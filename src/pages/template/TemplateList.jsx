import { Page } from '../../components/Page';
import { getStorefronts } from '../../data/catalogue';
import { StoreCard } from '../../components/StoreCard';
import { Templates } from '../../components/DesignConcepts';

export const TemplateList=()=><Page title="Templates" intro="Explore live stores and design concepts before you build."><div className="grid3">{getStorefronts().map(s=><StoreCard key={s.id} s={s}/>)}</div><Templates/></Page>;
