// Blog photos: free stock photos from Unsplash (unsplash.com/license: free
// for commercial use, no credit required), picked to match each post. The
// number after each import is the Unsplash photo id, for finding the original.
// The first photo for a post is its cover (blog list and top of the post);
// the rest are placed before the post's subheads, spread through the text.
import type { ImageMetadata } from 'astro';

import bakingSoda from '../assets/images/blog/baking-soda.jpg'; // 1593095948071-474c5cc2989d
import beigeSofa from '../assets/images/blog/beige-sofa.jpg'; // 1775029676739-86443af4010d
import carpetCleanerSuit from '../assets/images/blog/carpet-cleaner-suit.jpg'; // 1742483359033-13315b247c74
import catOnRug from '../assets/images/blog/cat-on-rug.jpg'; // 1790180553542-bc61f18faeb2
import catPatternedRug from '../assets/images/blog/cat-patterned-rug.jpg'; // 1748882587276-996d393c7883
import chesterfield from '../assets/images/blog/chesterfield.jpg'; // 1573866926487-a1865558a9cf
import childEating from '../assets/images/blog/child-eating.jpg'; // 1760267982929-b038bf9b82e0
import dalmatian from '../assets/images/blog/dalmatian.jpg'; // 1544838395-536d74f37082
import dogColorfulRug from '../assets/images/blog/dog-colorful-rug.jpg'; // 1759693574081-14444549af50
import gloveSpray from '../assets/images/blog/glove-spray.jpg'; // 1628177142898-93e36e4e3a50
import handshake from '../assets/images/blog/handshake.jpg'; // 1521791136064-7986c2920216
import handshakeOutdoors from '../assets/images/blog/handshake-outdoors.jpg'; // 1665072204431-b3ba11bd6d06
import labOnRug from '../assets/images/blog/lab-on-rug.jpg'; // 1759015378755-933cfba32967
import lemonsSpray from '../assets/images/blog/lemons-spray.jpg'; // 1583907659441-addbe699e921
import livingRoom from '../assets/images/blog/living-room.jpg'; // 1583847268964-b28dc8f51f92
import microphone from '../assets/images/blog/microphone.jpg'; // 1554446422-d05db23719d2
import nailPolish from '../assets/images/blog/nail-polish.jpg'; // 1602585578130-c9076e09330d
import oilPouring from '../assets/images/blog/oil-pouring.jpg'; // 1768689033119-c3ac1e437d20
import paperTowelSpray from '../assets/images/blog/paper-towel-spray.jpg'; // 1550963295-019d8a8a61c5
import polishDrips from '../assets/images/blog/polish-drips.jpg'; // 1759526997116-c8f4f2431869
import robotVacuum from '../assets/images/blog/robot-vacuum.jpg'; // 1762501748150-7fd88647fc2c
import sofaRedRug from '../assets/images/blog/sofa-red-rug.jpg'; // 1534889156217-d643df14f14a
import spilledMug from '../assets/images/blog/spilled-mug.jpg'; // 1716808154878-e812fdb842e8
import steamTile from '../assets/images/blog/steam-tile.jpg'; // 1776585617123-84cb50100bd0
import tiledKitchen from '../assets/images/blog/tiled-kitchen.jpg'; // 1784288195989-056788fdae4c
import vacuumOttoman from '../assets/images/blog/vacuum-ottoman.jpg'; // 1686178827149-6d55c72d81df
import vacuumRugSneakers from '../assets/images/blog/vacuum-rug-sneakers.jpg'; // 1527515673510-8aa78ce21f9b
import vacuumingLivingRoom from '../assets/images/blog/vacuuming-living-room.jpg'; // 1758523670739-0d26a3ee976d
import wetVacuum from '../assets/images/blog/wet-vacuum.jpg'; // 1765970101654-337b573142fb
import whiteTileGrout from '../assets/images/blog/white-tile-grout.jpg'; // 1580398562556-d33329a0f29b
import yellowSpray from '../assets/images/blog/yellow-spray.jpg'; // 1563453392212-326f5e854473

export interface BlogPhoto { src: ImageMetadata; alt: string }

const p = (src: ImageMetadata, alt: string): BlogPhoto => ({ src, alt });

const bakingSodaP = p(bakingSoda, 'A scoop of white baking soda powder');
const beigeSofaP = p(beigeSofa, 'A beige fabric sofa with throw pillows');
const carpetCleanerSuitP = p(carpetCleanerSuit, 'A cleaner in a protective suit cleaning a carpet');
const catOnRugP = p(catOnRug, 'A tabby cat walking across a fluffy rug in the sun');
const catPatternedRugP = p(catPatternedRug, 'A fluffy cat lying on a patterned rug');
const chesterfieldP = p(chesterfield, 'A brown leather Chesterfield sofa');
const childEatingP = p(childEating, 'A young child in a high chair eating from a bowl with a spoon');
const dalmatianP = p(dalmatian, 'A Dalmatian lying on a rug');
const dogColorfulRugP = p(dogColorfulRug, 'A dog lying on a colorful patterned rug');
const gloveSprayP = p(gloveSpray, 'A hand in a blue glove holding a spray bottle');
const handshakeP = p(handshake, 'Two people shaking hands');
const handshakeOutdoorsP = p(handshakeOutdoors, 'Two people shaking hands outdoors');
const labOnRugP = p(labOnRug, 'A yellow Labrador resting its head on a gray rug');
const lemonsSprayP = p(lemonsSpray, 'Lemons beside a glass spray bottle of homemade cleaner');
const livingRoomP = p(livingRoom, 'A bright living room with a sofa, rug, and coffee table');
const microphoneP = p(microphone, 'A studio microphone');
const nailPolishP = p(nailPolish, 'Bottles of nail polish');
const oilPouringP = p(oilPouring, 'Oil pouring from a spout');
const paperTowelSprayP = p(paperTowelSpray, 'A roll of paper towels and a spray bottle of cleaner');
const polishDripsP = p(polishDrips, 'Nail polish dripping down the side of a block');
const robotVacuumP = p(robotVacuum, 'A robot vacuum picking up crumbs from a floor');
const sofaRedRugP = p(sofaRedRug, 'A gray sofa above a red patterned area rug in a bright living room');
const spilledMugP = p(spilledMug, 'A tipped-over mug with a drink spilled across a table');
const steamTileP = p(steamTile, 'A steam cleaner releasing hot steam on a tiled wall');
const tiledKitchenP = p(tiledKitchen, 'Morning sun across a tiled kitchen floor');
const vacuumOttomanP = p(vacuumOttoman, 'A person in gloves vacuuming a gray upholstered ottoman');
const vacuumRugSneakersP = p(vacuumRugSneakers, 'A vacuum cleaner on a patterned rug next to a pair of sneakers');
const vacuumingLivingRoomP = p(vacuumingLivingRoom, 'A woman vacuuming the floor of a sunny room');
const wetVacuumP = p(wetVacuum, 'A floor cleaner washing a light floor');
const whiteTileGroutP = p(whiteTileGrout, 'Close-up of white tiles and grout lines');
const yellowSprayP = p(yellowSpray, 'A gloved hand holding a yellow spray bottle');

export const BLOG_PHOTOS: Record<string, { cover: BlogPhoto; body: BlogPhoto[] }> = {
  'pet-urine-smell-in-carpet': { cover: labOnRugP, body: [paperTowelSprayP, catPatternedRugP] },
  'carpet-care-with-pets': { cover: dogColorfulRugP, body: [catOnRugP, dalmatianP] },
  'red-juice-and-food-stains-on-carpet': { cover: spilledMugP, body: [childEatingP, yellowSprayP] },
  'nail-polish-oil-and-hair-gel-on-carpet': { cover: polishDripsP, body: [nailPolishP, oilPouringP] },
  'carpet-cleaning-hacks-that-backfire': { cover: lemonsSprayP, body: [bakingSodaP, gloveSprayP] },
  'vacuuming-carpet-the-right-way': { cover: vacuumingLivingRoomP, body: [vacuumRugSneakersP, robotVacuumP] },
  'diy-carpet-cleaning-vs-professional': { cover: sofaRedRugP, body: [carpetCleanerSuitP, wetVacuumP] },
  'tile-and-grout-cleaning': { cover: tiledKitchenP, body: [whiteTileGroutP, steamTileP] },
  'upholstery-cleaning-codes': { cover: beigeSofaP, body: [vacuumOttomanP, chesterfieldP] },
  'jacsonville-wwrj-27': { cover: microphoneP, body: [livingRoomP] },
  'member-of-the-nassau-county-chamber-of-commerce': { cover: handshakeP, body: [handshakeOutdoorsP] },
};
