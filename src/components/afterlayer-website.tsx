import Image from "next/image";
import { Arrow } from "@/components/icons";
import type { Locale } from "@/content/types";

const copy = {
  en: {
    link: "Visit afterlayer.eu",
    captions: ["Digital Product Passport", "Brand workspace preview", "Aftercare across the product lifecycle"],
    descriptions: ["A phone displaying a sample Barbour jacket passport", "A concept dashboard showing product records and sample lifecycle metrics", "A quilted jacket surrounded by six aftercare features: registration, warranty, care, repair, spare parts and ownership transfer"],
  },
  it: {
    link: "Visita afterlayer.eu",
    captions: ["Passaporto digitale di prodotto", "Anteprima dello spazio di lavoro", "Assistenza lungo il ciclo di vita del prodotto"],
    descriptions: ["Uno smartphone mostra un passaporto di esempio per una giacca Barbour", "Un prototipo di dashboard con schede prodotto e metriche dimostrative sul ciclo di vita", "Una giacca trapuntata circondata da sei servizi post-vendita: registrazione, garanzia, cura, riparazione, ricambi e trasferimento di proprietà"],
  },
  tr: {
    link: "afterlayer.eu’yu ziyaret et",
    captions: ["Dijital Ürün Pasaportu", "Marka çalışma alanı önizlemesi", "Ürünün yaşam döngüsü boyunca satış sonrası destek"],
    descriptions: ["Barbour ceketin örnek ürün pasaportunu gösteren bir telefon", "Ürün kayıtlarını ve örnek yaşam döngüsü metriklerini gösteren panel tasarımı", "Kapitone ceketin etrafında altı satış sonrası özellik: kayıt, garanti, bakım, onarım, yedek parça ve sahiplik devri"],
  },
};

export function AfterlayerWebsiteLink({ locale, href }: { locale: Locale; href: string }) {
  return <a className="afterlayer-website__link" href={href}>{copy[locale].link}<Arrow /></a>;
}

export function AfterlayerWebsite({ locale }: { locale: Locale }) {
  const { captions, descriptions } = copy[locale];

  return (
    <div className="afterlayer-website">
      <div className="afterlayer-website__gallery">
        <figure>
          <div className="afterlayer-website__image afterlayer-website__image--passport">
            <Image src="/images/afterlayer/passport-in-hand.webp" width={586} height={918} alt={descriptions[0]} sizes="(max-width: 700px) 70vw, 350px" />
          </div>
          <figcaption>{captions[0]}</figcaption>
        </figure>
        <figure>
          <div className="afterlayer-website__image afterlayer-website__image--workspace">
            <Image src="/images/afterlayer/workspace-preview.webp" width={1147} height={909} alt={descriptions[1]} sizes="(max-width: 700px) 90vw, 550px" />
          </div>
          <figcaption>{captions[1]}</figcaption>
        </figure>
      </div>
    </div>
  );
}

export function AfterlayerLifecycle({ locale }: { locale: Locale }) {
  const { captions, descriptions } = copy[locale];

  return (
    <figure className="afterlayer-website__lifecycle">
      <Image
        src="/images/afterlayer/product-lifecycle.png"
        width={2636}
        height={1492}
        alt={descriptions[2]}
        sizes="(max-width: 1000px) 90vw, 960px"
      />
      <figcaption>{captions[2]}</figcaption>
    </figure>
  );
}
