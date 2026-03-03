export async function safeRevalidateTag(tag: string): Promise<void> {
  try {
    const { revalidateTag } = await import('next/cache')
    revalidateTag(tag)
  } catch {
    // Outside Next.js runtime — silently skip
  }
}
