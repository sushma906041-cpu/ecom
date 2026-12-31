import { pages } from '../../data/pages';
import { Page } from '../../components/Page';
import { Cards } from '../../components/Cards';

export function Info({ id }) { const p = pages[id]; return <Page title={p.title} intro={p.intro}><Cards items={p.items}/></Page>; }
