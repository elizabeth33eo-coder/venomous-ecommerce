import { cookies } from "next/headers";

export async function tieneSesion(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  return Boolean(token?.value);
}