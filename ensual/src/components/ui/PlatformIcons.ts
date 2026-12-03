import {
  siMeta, siGoogle, siGoogleads, siYoutube, siTiktok, siPinterest, siSnapchat, siX,
  siReddit, siApple, siSpotify, siBigbasket, siTata, siFacebook, siInstagram,
  siShopify, siWordpress, siGoogleanalytics, siHubspot, siZapier, siGooglesheets,
  siWhatsapp, siZomato,
} from 'simple-icons'

const ICON_PATHS: Record<string, string> = {
  google: siGoogleads.path,
  googlebrand: siGoogle.path,
  meta: siMeta.path,
  youtube: siYoutube.path,
  tiktok: siTiktok.path,
  pinterest: siPinterest.path,
  snapchat: siSnapchat.path,
  x: siX.path,
  reddit: siReddit.path,
  apple: siApple.path,
  spotify: siSpotify.path,
  bigbasket: siBigbasket.path,
  tataneu: siTata.path,
  facebook: siFacebook.path,
  instagram: siInstagram.path,
  shopify: siShopify.path,
  wordpress: siWordpress.path,
  ga4: siGoogleanalytics.path,
  hubspot: siHubspot.path,
  zapier: siZapier.path,
  sheets: siGooglesheets.path,
  whatsapp: siWhatsapp.path,
  zomato: siZomato.path,
}

export function getPlatformIconPath(id: string): string | null {
  return ICON_PATHS[id] ?? null
}
