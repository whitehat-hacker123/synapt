import { LocaleLink } from "@/components/locale-link";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const { notFound: t } = await getDict();
  return (
    <div className="frame py-32">
      <h1 className="heading">{t.title}</h1>
      <p className="lead mt-4">{t.body}</p>
      <LocaleLink href="/" className="btn btn-solid mt-8">{t.home}</LocaleLink>
    </div>
  );
}
