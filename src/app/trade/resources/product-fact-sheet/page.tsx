import { CHARITY_STATEMENT_FULL } from '@/lib/charity'
import { requireTradeSession } from '@/lib/trade-portal/session-check'
import {
  TradeSheetSection,
  TradeSheetShell,
  TradeSpecGrid,
} from '@/components/trade-portal/TradeSheetShell'
import { EXPEDITION_SPICED } from '@/lib/trade-portal/product-data'

export const dynamic = 'force-dynamic'

export default async function ProductFactSheetPage() {
  await requireTradeSession()
  const p = EXPEDITION_SPICED

  return (
    <TradeSheetShell
      title="Product Fact Sheet"
      eyebrow="Expedition Spiced Rum"
      subtitle={p.tagline}
    >
      <TradeSheetSection title="Product">
        <TradeSpecGrid
          rows={[
            { label: 'Product name', value: p.name },
            { label: 'Category', value: p.category },
            { label: 'Legal name', value: p.legal_name },
            { label: 'Base spirit', value: p.base_spirit },
            { label: 'ABV', value: `${p.abv_percent}%` },
            { label: 'Volume', value: `${p.volume_ml}ml` },
            { label: 'Country of production', value: p.country_of_production },
            { label: 'Producer', value: p.producer },
            { label: 'Brand owner', value: p.brand_owner },
          ]}
        />
      </TradeSheetSection>

      <TradeSheetSection title="Awards">
        <p className="text-sm leading-relaxed">{p.awards}</p>
      </TradeSheetSection>

      <TradeSheetSection title="Bottle">
        <TradeSpecGrid
          rows={[
            { label: 'Bottle EAN', value: p.ean.bottle },
            { label: 'Order code', value: p.sku.bottle },
            { label: 'Closure', value: p.bottle.closure },
            { label: 'Height', value: `${p.bottle.height_mm} mm` },
            { label: 'Widest point', value: `${p.bottle.widest_point_mm} mm` },
            { label: 'Weight (filled, approx.)', value: `${p.bottle.weight_filled_g} g` },
            { label: 'Measures per bottle', value: `${p.bottle.measures_25ml} × 25ml or ${p.bottle.measures_50ml} × 50ml` },
            { label: 'UK units per bottle', value: String(p.bottle.uk_units) },
            { label: 'Storage', value: p.serving.bottle_storage },
          ]}
        />
      </TradeSheetSection>

      <TradeSheetSection title="Case">
        <TradeSpecGrid
          rows={[
            { label: 'Case EAN', value: p.ean.case },
            { label: 'Order code', value: p.sku.case },
            { label: 'Bottles per case', value: String(p.case.units_per_case) },
            { label: 'Case weight', value: `${p.case.weight_kg} kg` },
            {
              label: 'Outer dimensions',
              value: `${p.case.length_mm} × ${p.case.width_mm} × ${p.case.height_mm} mm`,
            },
          ]}
        />
      </TradeSheetSection>

      <TradeSheetSection title="Ingredients">
        <p className="text-sm leading-relaxed">{p.ingredients}</p>
      </TradeSheetSection>

      <TradeSheetSection title="Dietary">
        <p className="text-sm leading-relaxed mb-2">
          Vegan. Vegetarian. Gluten-free. Dairy-free. Nut-free.
        </p>
        <p className="text-sm leading-relaxed">
          No artificial flavourings. No artificial colours. Declared allergens: {p.dietary.declared_allergens.toLowerCase()}
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="Tasting (summary)">
        <p className="text-sm leading-relaxed">{p.tasting.character} Full tasting notes available on the dedicated trade resource.</p>
      </TradeSheetSection>

      <TradeSheetSection title="Brand">
        <p className="text-sm leading-relaxed">
          Jerry Can Spirits is veteran-owned and bootstrapped. Founded by two Royal Signals veterans. Macerated by our British partner distillery. {CHARITY_STATEMENT_FULL} Expedition Spiced Rum is the company&apos;s first release.
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="Responsible drinking">
        <p className="text-sm leading-relaxed">
          For the facts about alcohol, visit{' '}
          <a
            href="https://www.drinkaware.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-gold-300 print:text-black"
          >
            drinkaware.co.uk
          </a>
          . Avoid alcohol if pregnant. Please drink responsibly.
        </p>
      </TradeSheetSection>
    </TradeSheetShell>
  )
}
