import { NextResponse } from "next/server";

interface CloudinaryResource {
  public_id: string;
  version: number;
  format: string;
  width?: number;
  height?: number;
}

export async function GET() {
  try {
    const res = await fetch("https://res.cloudinary.com/mannr075/image/list/gallery.json", {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to load Cloudinary gallery", items: [] },
        { status: res.status }
      );
    }

    const data = (await res.json()) as { resources?: CloudinaryResource[] };
    const items = (data.resources ?? []).map((img) => ({
      id: img.public_id,
      url: `https://res.cloudinary.com/mannr075/image/upload/f_auto,q_auto,w_1200/v${img.version}/${img.public_id}.${img.format}`,
      thumbUrl: `https://res.cloudinary.com/mannr075/image/upload/f_auto,q_auto,w_800/v${img.version}/${img.public_id}.${img.format}`,
      width: img.width,
      height: img.height,
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Gallery fetch error:", error);
    return NextResponse.json({ error: "Gallery unavailable", items: [] }, { status: 500 });
  }
}
