import { TextMenuItemModel } from '../../../../app/shared/menu/menu-item/models/text.model';
import { MenuSection } from '../../../../app/shared/menu/menu-section.model';

// Sections du menu public repérées par leur clé de traduction (voir src/app/shared/menu/providers/).
export const BROWSE_SECTION_TEXT = 'menu.section.browse_global';

export const COMMUNITY_LIST_SECTION_TEXT = 'menu.section.browse_global_communities_and_collections';

export function getSectionText(section: MenuSection): string | undefined {
  return (section?.model as TextMenuItemModel)?.text;
}
