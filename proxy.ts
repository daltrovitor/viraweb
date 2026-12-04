// Hello World
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/** Legacy checkout links from the former Odonto product keep resolving on its own domain. */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const hostname = request.headers.get("host")?.split(":")[0]?.toLowerCase()
  if (hostname === "blacksushi.viraweb.dev.br" && pathname === "/") {
    const proposal = request.nextUrl.clone()
    proposal.pathname = "/proposta-black-sushi"
    return NextResponse.rewrite(proposal)
  }

  if (hostname === "xn--lowbistr-c4a.viraweb.dev.br") {
    return NextResponse.redirect(new URL(`https://loubistro.viraweb.dev.br${pathname}${search}`), 308)
  }

  if (hostname === "loubistro.viraweb.dev.br" && pathname === "/") {
    const proposal = request.nextUrl.clone()
    proposal.pathname = "/lou-bistro"
    return NextResponse.rewrite(proposal)
  }

  if (hostname === "forneria1121.viraweb.dev.br" && pathname === "/") {
    const proposal = request.nextUrl.clone()
    proposal.pathname = "/proposta-forneria-1121"
    return NextResponse.rewrite(proposal)
  }

  if (pathname.includes("/checkout")) {
    return NextResponse.redirect(new URL(`https://odonto.viraweb.dev.br${pathname}${search}`), 301)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
}
