// next-intl의 클라이언트 훅은 use-intl 위에 얹혀 있다. Next 런타임 없이 쓰려고 use-intl을 그대로 내보낸다
export { useTranslations, useLocale, useMessages, useFormatter, useNow, useTimeZone, IntlProvider as NextIntlClientProvider } from 'use-intl';
