import { Item } from '../../../../../app/core/shared/item.model';

/** Vrai si la personne est inactive (UdeM.statut) : un message remplace alors son unité d'affiliation. */
export function isInactivePerson(item: Item | undefined): boolean {
  return item?.firstMetadataValue('UdeM.statut')?.trim().toLowerCase() === 'inactif';
}
