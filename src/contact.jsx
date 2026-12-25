import {config} from './data/site';
export const ContactLinks=()=><p className="flex flex-wrap gap-4 my-4"><a className="underline" href={`mailto:${config.email}`}>{config.email}</a><a className="underline" href={config.instagram} target="_blank" rel="noreferrer">Instagram: @e_commercestudio</a></p>;
