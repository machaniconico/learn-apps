import type { CategoryContent } from "./types";
import { basicsCategory } from "./categories/basics";
import { controlCategory } from "./categories/control";
import { functionsCategory } from "./categories/functions";
import { ownershipCategory } from "./categories/ownership";
import { structsEnumsCategory } from "./categories/structs-enums";
import { collectionsCategory } from "./categories/collections";
import { errorHandlingCategory } from "./categories/error-handling";
import { genericsTraitsCategory } from "./categories/generics-traits";
import { lifetimesCategory } from "./categories/lifetimes";
import { iteratorsClosuresCategory } from "./categories/iterators-closures";
import { modulesCargoCategory } from "./categories/modules-cargo";
import { smartPointersCategory } from "./categories/smart-pointers";
import { concurrencyCategory } from "./categories/concurrency";
import { testingMacrosCategory } from "./categories/testing-macros";
import { ecosystemCategory } from "./categories/ecosystem";
import { tauriCategory } from "./categories/tauri";

export const CATEGORY_CONTENTS: Record<string, CategoryContent> = {
  basics: basicsCategory,
  control: controlCategory,
  functions: functionsCategory,
  ownership: ownershipCategory,
  "structs-enums": structsEnumsCategory,
  collections: collectionsCategory,
  "error-handling": errorHandlingCategory,
  "generics-traits": genericsTraitsCategory,
  lifetimes: lifetimesCategory,
  "iterators-closures": iteratorsClosuresCategory,
  "modules-cargo": modulesCargoCategory,
  "smart-pointers": smartPointersCategory,
  concurrency: concurrencyCategory,
  "testing-macros": testingMacrosCategory,
  ecosystem: ecosystemCategory,
  tauri: tauriCategory,
};
