import { useTranslation } from 'react-i18next'
import { type Product } from './apiEndoflifeDate.ts'
import { ProductCards } from './ProductCards.tsx'
import { ProductSearch, useProductList } from './ProductSearch.tsx'
import { pStrings, useUrlState } from './state/useUrlState.ts'
import { ScreenTitle } from './ui-components/ScreenTitle.tsx'
import { SpinnerBars } from './ui-components/SpinnerIcons.tsx'
import { TextLink } from './ui-components/TextLink.tsx'
import { withSvgProps } from './ui-components/withSvgProps.tsx'

export const Dashboard = () => {
  const [productIds, setProductIds] = useUrlState('products', pStrings())

  const withProduct = (p: Pick<Product, 'productId'>) =>
    setProductIds((ps) => ps.some(productId => productId === p.productId) ? ps : [...ps, p.productId])

  const withoutProduct = (p: Pick<Product, 'productId'>) =>
    setProductIds((ps) => ps.filter(productId => productId !== p.productId))

  const { t } = useTranslation('ui')
  return <>
    <header className="container flex flex-row flex-wrap items-start gap-2 p-2 pt-8">
      <ScreenTitle text={t('title')} />
      <span className="flex grow flex-row flex-wrap items-baseline justify-end gap-4">
        <TextLink to="/all">show all</TextLink>
        <ProductSearch onSelect={withProduct} />
      </span>
    </header>
    <main className="container pb-4">
      {productIds.length > 0
        ? <ProductCards products={productIds.map(productId => ({ productId }))} onRemove={withoutProduct} />
        : <EmptyDashboard />}
    </main>
  </>
}

export const AllProductsDashboard = () => {
  const { products, isLoading } = useProductList()

  const { t } = useTranslation('ui')

  const sortedProducts = products?.toSorted((a, b) => a.label.localeCompare(b.label))

  return <>
    <header className="container p-2 pt-8">
      <ScreenTitle text={t('title')} />
    </header>
    <main className="container pb-4">
      {isLoading ? <SpinnerBars /> : sortedProducts && <ProductCards products={sortedProducts} />}
    </main>
  </>
}

const EmptyDashboard = () => {
  const { t } = useTranslation('ui')

  return <div className="relative mx-auto mt-4 w-fit p-2 text-center md:mt-28">
    <h2 className="text-2xl">{t('dashboard.empty.title')}</h2>
    <p className="mt-2 text-placeholder-text">{t('dashboard.empty.hint')}</p>
    <LoopingArrowIcon aria-hidden className="absolute bottom-1/2 left-full hidden h-36 w-48 text-placeholder-text md:block" />
  </div>
}

/** hand-drawn arrow starting bottom left, going right through a loop and turning left to point upwards */
const LoopingArrowIcon = withSvgProps((props) =>
  <svg xmlns="http://www.w3.org/2000/svg" width="220" height="160" viewBox="0 0 220 160" {...props}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M5 150C45 152 80 135 100 105C120 75 125 45 95 42C60 40 30 70 38 100C46 130 110 130 150 105C185 83 200 50 205 10" />
      <path d="M193 26L205 10L214 28" />
    </g>
  </svg>
)
