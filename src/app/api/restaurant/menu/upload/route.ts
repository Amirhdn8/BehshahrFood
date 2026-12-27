
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { requireRole } from "@/lib/server/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_REQUEST_SIZE = MAX_FILE_SIZE + 256 * 1024;

type ImageFormat = {
  mime: string;
  extension: string;
};

function detectImageFormat(buffer: Buffer): ImageFormat | null {
  // JPEG
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return {
      mime: "image/jpeg",
      extension: ".jpg",
    };
  }

  // PNG
  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47,
    0x0d, 0x0a, 0x1a, 0x0a,
  ]);

  if (
    buffer.length >= pngSignature.length &&
    buffer.subarray(0, 8).equals(pngSignature)
  ) {
    return {
      mime: "image/png",
      extension: ".png",
    };
  }

  // WEBP
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return {
      mime: "image/webp",
      extension: ".webp",
    };
  }

  return null;
}

export async function POST(request: Request) {
  try {
    // فقط صاحب حساب رستوران اجازه آپلود دارد.
    const session = await requireRole(["restaurant"]);

    if (!session) {
      return NextResponse.json(
        { error: "دسترسی رستوران لازم است." },
        { status: 403 }
      );
    }

    // جلوگیری از دریافت درخواست‌های بسیار بزرگ.
    const contentLength = Number(request.headers.get("content-length"));

    if (
      Number.isFinite(contentLength) &&
      contentLength > MAX_REQUEST_SIZE
    ) {
      return NextResponse.json(
        { error: "حجم درخواست بیش از حد مجاز است." },
        { status: 413 }
      );
    }

    const formData = await request.formData().catch(() => null);
    const file = formData?.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "فایل تصویر انتخاب نشده است." },
        { status: 400 }
      );
    }

    if (file.size <= 0) {
      return NextResponse.json(
        { error: "فایل انتخاب‌شده خالی است." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "حجم تصویر نباید بیشتر از ۵ مگابایت باشد." },
        { status: 413 }
      );
    }

    // بررسی محتوای واقعی فایل، نه فقط پسوند یا MIME ارسالی مرورگر.
    const buffer = Buffer.from(await file.arrayBuffer());
    const format = detectImageFormat(buffer);

    if (!format) {
      return NextResponse.json(
        {
          error:
            "محتوای فایل معتبر نیست. فقط تصویر واقعی JPG، PNG یا WEBP مجاز است.",
        },
        { status: 415 }
      );
    }

    const uploadDirectory = path.join(
      process.cwd(),
      "public",
      "uploads",
      "foods"
    );

    await mkdir(uploadDirectory, { recursive: true });

    const filename = `${randomUUID()}${format.extension}`;
    const filePath = path.join(uploadDirectory, filename);

    // نام تصادفی و ایجاد انحصاری فایل برای جلوگیری از بازنویسی.
    await writeFile(filePath, buffer, { flag: "wx" });

    return NextResponse.json(
      {
        image: `/uploads/foods/${filename}`,
        mimeType: format.mime,
        size: buffer.length,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "در ذخیره تصویر خطایی رخ داد. دوباره تلاش کنید." },
      { status: 500 }
    );
  }
}
