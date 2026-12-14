import {Deck, type SlideDef} from '@/components/Deck';
import {Close} from '@/slides/Close';
import {Control} from '@/slides/Control';
import {Cover} from '@/slides/Cover';
import {HowItHurts} from '@/slides/HowItHurts';
import {HowWeSolve} from '@/slides/HowWeSolve';
import {Privacy} from '@/slides/Privacy';
import {Problem} from '@/slides/Problem';
import {ShouldWe} from '@/slides/ShouldWe';
import {Uses} from '@/slides/Uses';
import {WhoSuffers} from '@/slides/WhoSuffers';
import {WorthSolving} from '@/slides/WorthSolving';

/** Slide order. The id is the URL hash (e.g. /#privacy); the label shows in the footer and side dots. */
const SLIDES: SlideDef[] = [
  {id: 'cover', label: 'Intro', node: <Cover />},
  {id: 'problem', label: 'The problem', node: <Problem />},
  {id: 'who', label: 'Who suffers', node: <WhoSuffers />},
  {id: 'hurt', label: 'How it hurts', node: <HowItHurts />},
  {id: 'worth', label: 'Worth solving?', node: <WorthSolving />},
  {id: 'should', label: 'Should it be solved?', node: <ShouldWe />},
  {id: 'how', label: 'How we solve it', node: <HowWeSolve />},
  {id: 'control', label: 'You stay in control', node: <Control />},
  {id: 'uses', label: 'Uses', node: <Uses />},
  {id: 'privacy', label: 'On-device & privacy', node: <Privacy />},
  {id: 'close', label: 'Close', node: <Close />},
];

export default function Page() {
  return <Deck slides={SLIDES} />;
}
