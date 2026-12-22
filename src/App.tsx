// import { Uikit } from './components/Uikit';
import './App.css';
import { Footer } from './widgets/Footer';
import { Stage } from './widgets/Stage';
import type { TStageListItem } from './widgets/Stage/Stage.tsx';
import { About } from './widgets/About';
import { Features, type TFeaturesItem } from './widgets/Features';
import { Screenshots, type TScreenshotsItem } from './widgets/Sreenshots';
import { Reviews, type TReviewsItem } from './widgets/Reviews';
import { Prices, type TPricesItem } from './widgets/Prices';

const stageList: TStageListItem[] = [
    {
        id: 1,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, quis.',
    },
    {
        id: 2,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, quis.',
    },
    {
        id: 3,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, quis.',
    },
    {
        id: 4,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, quis.',
    },
    {
        id: 5,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem, quis.',
    },
];

const featuresList: TFeaturesItem[] = [
    {
        id: 1,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
    {
        id: 2,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
    {
        id: 3,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
    {
        id: 4,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
    {
        id: 5,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
    {
        id: 6,
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus, non possimus quam, quisquam reiciendis saepe sed, totam? Accusamus assumenda hic sequi?',
    },
];

const screenshotsList: TScreenshotsItem[] = [
    {
        id: 1,
        title: 'Lorem ipsum dolor',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 2,
        title: 'Lorem ipsum dolor',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 3,
        title: 'Lorem ipsum dolor',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 4,
        title: 'Lorem ipsum dolor',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
];

const reviewsList: TReviewsItem[] = [
    {
        id: 1,
        title: 'Lorem ipsum',
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 2,
        title: 'Lorem ipsum',
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 3,
        title: 'Lorem ipsum',
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
    {
        id: 4,
        title: 'Lorem ipsum',
        text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laudantium molestiae neque recusandae. Aliquam aut cupiditate dolorem maiores necessitatibus',
    },
];

const pricesList: TPricesItem[] = [
    { id: 1, title: 'Standard', sum: '100', titleBtn: 'Buy' },
    { id: 2, title: 'Premium', sum: '150', titleBtn: 'Buy' },
    { id: 3, title: 'Lux', sum: '200', titleBtn: 'Buy' },
];

const aboutDescription =
    'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus adipisci blanditiis excepturi illo, ipsum maxime modi neque nobis, placeat possimus quae quia quidem quod saepe sed soluta sunt totam voluptas. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus adipisci blanditiis excepturi illo, ipsum maxime modi neque nobis, placeat possimus quae quia quidem quod saepe sed soluta sunt totam voluptas.';

function App() {
    return (
        <>
            <main>
                {/*<Uikit />*/}
                <Stage title={'Product name'} stageList={stageList} />
                <About title={'About your product'} description={aboutDescription} />
                <Features title={'Product features'} featuresList={featuresList} />
                <Screenshots title={'Screenshots'} screenshotsList={screenshotsList} />
                <Reviews title={'Reviews'} reviewsList={reviewsList} />
                <Prices title={'Prices'} pricesList={pricesList} />
            </main>
            <Footer />
        </>
    );
}

export default App;
