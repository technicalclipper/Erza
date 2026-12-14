import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadSans} from '@remotion/google-fonts/InstrumentSans';
import {loadFont as loadMono} from '@remotion/google-fonts/DMMono';

/** Same type as the pitch deck: serif headlines, sans UI, mono labels. */
export const {fontFamily: SERIF} = loadSerif('normal', {weights: ['400'], subsets: ['latin']});
loadSerif('italic', {weights: ['400'], subsets: ['latin']});
export const {fontFamily: SANS} = loadSans('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext']});
export const {fontFamily: MONO} = loadMono('normal', {weights: ['400', '500'], subsets: ['latin']});
