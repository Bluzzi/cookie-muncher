import type { RemoveDomCookieOptions } from "#/typing/cookie";
import { serializeCookie } from "#/http/serializer";
import { isCookieEnabled } from "#/utils/cookie";
import { CookieMaxAge } from "#/utils/duration";

export const removeCookie = (name: string, options?: RemoveDomCookieOptions): void => {
  isCookieEnabled();

  document.cookie = serializeCookie(
    { name, value: "" },
    {
      ...options,
      maxAge: CookieMaxAge.Now,
    },
  );
};
