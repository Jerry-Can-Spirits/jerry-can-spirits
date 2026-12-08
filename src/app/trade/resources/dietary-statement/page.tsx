import { requireTradeSession } from '@/lib/trade-portal/session-check'
import { TradeSheetSection, TradeSheetShell } from '@/components/trade-portal/TradeSheetShell'
import { EXPEDITION_SPICED } from '@/lib/trade-portal/product-data'

export const dynamic = 'force-dynamic'

const STATEMENT_VERSION = '1.1'
const STATEMENT_DATE = '8 December 2026'

export default async function DietaryStatementPage() {
  await requireTradeSession()
  const p = EXPEDITION_SPICED

  return (
    <TradeSheetShell
      title="Dietary and Allergen Statement"
      eyebrow="Expedition Spiced Rum"
      subtitle={`Version ${STATEMENT_VERSION}. Issued ${STATEMENT_DATE}. Applies to ${p.dietary.applies_to}.`}
    >
      <TradeSheetSection title="Summary">
        <p className="text-sm leading-relaxed">
          Expedition Spiced Rum contains no declared allergens. {p.dietary.suitable_for} {p.dietary.contains_no} No artificial flavourings, artificial colours, or essences are used at any stage of production.
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="Dietary status">
        <ul className="text-sm leading-relaxed space-y-1">
          <li>Suitable for vegans.</li>
          <li>Suitable for vegetarians.</li>
          <li>No gluten-containing cereals as ingredients.</li>
          <li>No milk as an ingredient.</li>
          <li>No nuts as ingredients.</li>
          <li>No artificial flavourings.</li>
          <li>No artificial colours.</li>
        </ul>
      </TradeSheetSection>

      <TradeSheetSection title="Declared allergens">
        <p className="text-sm leading-relaxed">
          {p.dietary.declared_allergens} None of the 14 allergens that UK food law requires to be declared is intentionally added.
        </p>
        <p className="text-sm leading-relaxed mt-2">
          We hold no statement on other products handled at the production site, so we cannot rule out cross-contact.
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="Ingredients">
        <p className="text-sm leading-relaxed">{p.ingredients}</p>
        <p className="text-sm leading-relaxed mt-2 text-parchment-300 print:text-black/70">
          All spices are sourced as whole botanicals. Macerated by {p.distillery}.
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="Production notes">
        <p className="text-sm leading-relaxed">
          Caribbean rum base, {p.abv_percent}% ABV, {p.volume_ml}ml. Macerated with whole botanicals and bourbon oak by {p.distillery}. No artificial flavourings, colours or sweeteners.
        </p>
      </TradeSheetSection>

      <TradeSheetSection title="What this statement rests on">
        <p className="text-sm leading-relaxed">
          This statement rests on the producer&apos;s written ingredient and allergen declaration for {p.dietary.applies_to}. No laboratory allergen testing has been carried out. It reflects the formulation in effect on the date issued, and a new statement is issued for each batch. Questions to{' '}
          <a
            href="mailto:trade@jerrycanspirits.co.uk"
            className="underline text-gold-300 print:text-black"
          >
            trade@jerrycanspirits.co.uk
          </a>
          .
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
