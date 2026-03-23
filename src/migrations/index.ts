import * as migration_20260323_094746_add_new_collections from './20260323_094746_add_new_collections';

export const migrations = [
  {
    up: migration_20260323_094746_add_new_collections.up,
    down: migration_20260323_094746_add_new_collections.down,
    name: '20260323_094746_add_new_collections'
  },
];
