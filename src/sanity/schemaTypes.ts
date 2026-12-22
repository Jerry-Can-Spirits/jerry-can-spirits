import { type SchemaTypeDefinition } from 'sanity'

import cocktail from './schemaTypes/cocktail'
import ingredient from './schemaTypes/ingredient'
import equipment from './schemaTypes/equipment'
import product from './schemaTypes/product'
import guide from './schemaTypes/guide'
import tradeHelp from './schemaTypes/tradeHelp'
import cartUpsell from './schemaTypes/cartUpsell'
import person from './schemaTypes/person'
import review from './schemaTypes/review'
import comparisonTable from './schemaTypes/comparisonTable'
import source from './schemaTypes/source'
import event from './schemaTypes/event'
import dispatch from './schemaTypes/dispatch'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [cocktail, ingredient, equipment, product, guide, tradeHelp, cartUpsell, person, review, comparisonTable, source, event, dispatch],
}
