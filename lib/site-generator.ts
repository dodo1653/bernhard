import { SiteConfig, TokenData } from './types';
import { fetchTokenData, analyzeContext } from './token-data';
import { buildAesthetic } from './style-generator';
import { THEME_PALETTES, selectTemplate } from './templates';

export async function generateSiteConfig(mint: string): Promise<{ token: TokenData; config: SiteConfig; aesthetic: ReturnType<typeof buildAesthetic> }> {
  const token = await fetchTokenData(mint);
  token.theme = analyzeContext(token);
  const config = selectTemplate(token);
  const aesthetic = buildAesthetic(token);
  return { token, config, aesthetic };
}
