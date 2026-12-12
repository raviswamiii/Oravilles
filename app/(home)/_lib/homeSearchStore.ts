import { INITIAL_SEARCH, type StaySearch } from "@/app/(home)/_lib/staySearch";

/**
 * The home-page stay search, kept in memory only: it survives going to the
 * rooms page and back (client navigation keeps this module loaded), but a
 * refresh or a new tab starts again from the empty defaults. The rooms
 * page's "Clear search" empties it too, so the home bar matches.
 */
const SEARCH_CHANGED_EVENT = "homeSearchChanged";
let currentSearch: StaySearch = INITIAL_SEARCH;

export const subscribeToHomeSearch = (onChange: () => void) => {
  window.addEventListener(SEARCH_CHANGED_EVENT, onChange);
  return () => window.removeEventListener(SEARCH_CHANGED_EVENT, onChange);
};

export const readHomeSearch = () => currentSearch;

/** Server and hydration snapshot: the empty defaults */
export const readInitialHomeSearch = () => INITIAL_SEARCH;

export const saveHomeSearch = (search: StaySearch) => {
  currentSearch = search;
  window.dispatchEvent(new Event(SEARCH_CHANGED_EVENT));
};

export const updateHomeSearch = (patch: Partial<StaySearch>) =>
  saveHomeSearch({ ...currentSearch, ...patch });

export const clearHomeSearch = () => saveHomeSearch(INITIAL_SEARCH);
