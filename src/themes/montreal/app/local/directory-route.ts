import { getCommunityPageRoute } from '../../../../app/community-page/community-page-routing-paths';
import { AppConfig } from '../../../../config/app-config.interface';
import { UUIDThemeConfig } from '../../../../config/theme.config';

/** Thème dont l'UUID est celui de la communauté du Répertoire des profils de recherche. */
const DIRECTORY_THEME = 'annuaires';

/** UUID de la communauté du Répertoire, ou undefined si le thème annuaires n'est pas configuré. */
export function getDirectoryUuid(appConfig: AppConfig): string | undefined {
  const theme = appConfig.themes?.find(({ name }) => name === DIRECTORY_THEME) as UUIDThemeConfig | undefined;
  return theme?.uuid;
}

/** Onglet Recherche du Répertoire, ou null si le thème annuaires n'est pas configuré. */
export function getDirectoryRoute(appConfig: AppConfig): string | null {
  const uuid = getDirectoryUuid(appConfig);
  return uuid ? `${getCommunityPageRoute(uuid)}/search` : null;
}
