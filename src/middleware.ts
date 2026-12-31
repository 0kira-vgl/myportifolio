import createMiddleware from "next-intl/middleware";
import { routing } from "./routing";

// o hreflang sai pelo metadata, com o domínio canônico
export default createMiddleware(routing, { alternateLinks: false });

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
