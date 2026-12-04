// Blog photos: free stock photos from Unsplash (unsplash.com/license: free
// for commercial use, no credit required), picked to match each post. The
// number after each import is the Unsplash photo id, for finding the original.
// The first photo for a post is its cover (blog list and top of the post);
// the rest are spread through the post text.
import type { ImageMetadata } from 'astro';

import babyHighChair from '../assets/images/blog/baby-high-chair.jpg'; // 1718471973355-899ac19e7d97
import bakingSoda from '../assets/images/blog/baking-soda.jpg'; // 1593095948071-474c5cc2989d
import bathroomTile from '../assets/images/blog/bathroom-tile.jpg'; // 1521783593447-5702b9bfd267
import bathroomVanity from '../assets/images/blog/bathroom-vanity.jpg'; // 1650894622076-e09ab837c502
import beigeSofa from '../assets/images/blog/beige-sofa.jpg'; // 1775029676739-86443af4010d
import blueLoveseat from '../assets/images/blog/blue-loveseat.jpg'; // 1484101403633-562f891dc89a
import carpetCleanerSuit from '../assets/images/blog/carpet-cleaner-suit.jpg'; // 1742483359033-13315b247c74
import catGrayCarpet from '../assets/images/blog/cat-gray-carpet.jpg'; // 1787392665045-d9cb5a4c7b5d
import catPatternedRug from '../assets/images/blog/cat-patterned-rug.jpg'; // 1748882587276-996d393c7883
import catTanCarpet from '../assets/images/blog/cat-tan-carpet.jpg'; // 1791283638795-def934c4603a
import chesterfield from '../assets/images/blog/chesterfield.jpg'; // 1573866926487-a1865558a9cf
import childEating from '../assets/images/blog/child-eating.jpg'; // 1760267982929-b038bf9b82e0
import dalmatian from '../assets/images/blog/dalmatian.jpg'; // 1544838395-536d74f37082
import dogBlueRug from '../assets/images/blog/dog-blue-rug.jpg'; // 1593382991128-13119782a537
import dogByVacuum from '../assets/images/blog/dog-by-vacuum.jpg'; // 1765970101531-8d116223af49
import dogColorfulRug from '../assets/images/blog/dog-colorful-rug.jpg'; // 1759693574081-14444549af50
import gloveSpray from '../assets/images/blog/glove-spray.jpg'; // 1628177142898-93e36e4e3a50
import grayCat from '../assets/images/blog/gray-cat.jpg'; // 1612174340967-c5186e69344f
import grayTiles from '../assets/images/blog/gray-tiles.jpg'; // 1534503442463-e0ddba45cf4c
import greenSofa from '../assets/images/blog/green-sofa.jpg'; // 1555041469-a586c61ea9bc
import greenSofaPillow from '../assets/images/blog/green-sofa-pillow.jpg'; // 1590251024078-8a6d9f90b02d
import handshake from '../assets/images/blog/handshake.jpg'; // 1521791136064-7986c2920216
import handshakeOutdoors from '../assets/images/blog/handshake-outdoors.jpg'; // 1665072204431-b3ba11bd6d06
import hexTileFloor from '../assets/images/blog/hex-tile-floor.jpg'; // 1570881826833-ad7b98b7dffe
import kidsTable from '../assets/images/blog/kids-table.jpg'; // 1642379831568-02d829485c77
import kilimRug from '../assets/images/blog/kilim-rug.jpg'; // 1594040226829-7f251ab46d80
import lemonsSpray from '../assets/images/blog/lemons-spray.jpg'; // 1583907659441-addbe699e921
import livingRoom from '../assets/images/blog/living-room.jpg'; // 1583847268964-b28dc8f51f92
import livingRoomRug from '../assets/images/blog/living-room-rug.jpg'; // 1615529182904-14819c35db37
import manVacuumingRug from '../assets/images/blog/man-vacuuming-rug.jpg'; // 1758691030988-c7c55ab2ba18
import microphone from '../assets/images/blog/microphone.jpg'; // 1554446422-d05db23719d2
import milkSplash from '../assets/images/blog/milk-splash.jpg'; // 1787099792967-03b0d4ec845b
import nailPolish from '../assets/images/blog/nail-polish.jpg'; // 1602585578130-c9076e09330d
import officeCarpet from '../assets/images/blog/office-carpet.jpg'; // 1781637590564-01c65dbf2039
import oilCruet from '../assets/images/blog/oil-cruet.jpg'; // 1474979266404-7eaacbcd87c5
import oilPouring from '../assets/images/blog/oil-pouring.jpg'; // 1768689033119-c3ac1e437d20
import orangeSectional from '../assets/images/blog/orange-sectional.jpg'; // 1616047006789-b7af5afb8c20
import paperTowelSpray from '../assets/images/blog/paper-towel-spray.jpg'; // 1550963295-019d8a8a61c5
import polishDrips from '../assets/images/blog/polish-drips.jpg'; // 1759526997116-c8f4f2431869
import puppyMat from '../assets/images/blog/puppy-mat.jpg'; // 1546527814-ea449b85aed1
import robotVacuum from '../assets/images/blog/robot-vacuum.jpg'; // 1762501748150-7fd88647fc2c
import rolledRug from '../assets/images/blog/rolled-rug.jpg'; // 1600166898405-da9535204843
import sageTiles from '../assets/images/blog/sage-tiles.jpg'; // 1523350165414-082d792c4bcc
import shibaRug from '../assets/images/blog/shiba-rug.jpg'; // 1760601397229-b4e08d459e3b
import sofaRedRug from '../assets/images/blog/sofa-red-rug.jpg'; // 1534889156217-d643df14f14a
import spilledMug from '../assets/images/blog/spilled-mug.jpg'; // 1716808154878-e812fdb842e8
import steamTile from '../assets/images/blog/steam-tile.jpg'; // 1776585617123-84cb50100bd0
import tiledKitchen from '../assets/images/blog/tiled-kitchen.jpg'; // 1784288195989-056788fdae4c
import vacuumConfetti from '../assets/images/blog/vacuum-confetti.jpg'; // 1527515637462-cff94eecc1ac
import vacuumDogSofa from '../assets/images/blog/vacuum-dog-sofa.jpg'; // 1778062868373-e3cb41963ae5
import vacuumOttoman from '../assets/images/blog/vacuum-ottoman.jpg'; // 1686178827149-6d55c72d81df
import vacuumRugSneakers from '../assets/images/blog/vacuum-rug-sneakers.jpg'; // 1527515673510-8aa78ce21f9b
import vacuumingLivingRoom from '../assets/images/blog/vacuuming-living-room.jpg'; // 1758523670739-0d26a3ee976d
import wetVacuum from '../assets/images/blog/wet-vacuum.jpg'; // 1765970101654-337b573142fb
import whiteSectional from '../assets/images/blog/white-sectional.jpg'; // 1609081144289-eacc3108cd03
import whiteTileGrout from '../assets/images/blog/white-tile-grout.jpg'; // 1580398562556-d33329a0f29b
import womanVacuuming from '../assets/images/blog/woman-vacuuming.jpg'; // 1758273705627-937374bfa978
import yellowSpray from '../assets/images/blog/yellow-spray.jpg'; // 1563453392212-326f5e854473

export interface BlogPhoto { src: ImageMetadata; alt: string }

const p = (src: ImageMetadata, alt: string): BlogPhoto => ({ src, alt });

const babyHighChairP = p(babyHighChair, 'A baby sitting in a high chair');
const bakingSodaP = p(bakingSoda, 'A scoop of white baking soda powder');
const bathroomTileP = p(bathroomTile, 'A bathroom with tiled walls and floor and a freestanding tub');
const bathroomVanityP = p(bathroomVanity, 'A bathroom with stone tile walls and a vanity');
const beigeSofaP = p(beigeSofa, 'A beige fabric sofa with throw pillows');
const blueLoveseatP = p(blueLoveseat, 'A light blue fabric loveseat with patterned throw pillows');
const carpetCleanerSuitP = p(carpetCleanerSuit, 'A cleaner in a protective suit cleaning a carpet');
const catGrayCarpetP = p(catGrayCarpet, 'A tabby cat asleep on a gray carpet');
const catPatternedRugP = p(catPatternedRug, 'A fluffy cat lying on a patterned rug');
const catTanCarpetP = p(catTanCarpet, 'A tabby cat stretched out on a tan carpet');
const chesterfieldP = p(chesterfield, 'A brown leather Chesterfield sofa');
const childEatingP = p(childEating, 'A young child in a high chair eating from a bowl with a spoon');
const dalmatianP = p(dalmatian, 'A Dalmatian lying on a rug');
const dogBlueRugP = p(dogBlueRug, 'A white dog lying on a blue and white rug');
const dogByVacuumP = p(dogByVacuum, 'A dog resting near an upright vacuum');
const dogColorfulRugP = p(dogColorfulRug, 'A dog lying on a colorful patterned rug');
const gloveSprayP = p(gloveSpray, 'A hand in a blue glove holding a spray bottle');
const grayCatP = p(grayCat, 'A gray cat lying on its side on a light rug');
const grayTilesP = p(grayTiles, 'Gray square floor tiles');
const greenSofaP = p(greenSofa, 'A green fabric sofa');
const greenSofaPillowP = p(greenSofaPillow, 'A dark green fabric sofa with a striped cushion');
const handshakeP = p(handshake, 'Two people shaking hands');
const handshakeOutdoorsP = p(handshakeOutdoors, 'Two people shaking hands outdoors');
const hexTileFloorP = p(hexTileFloor, 'A white and blue tiled floor in sunlight');
const kidsTableP = p(kidsTable, 'A child\'s plate, bowl, and spoon on a kitchen table');
const kilimRugP = p(kilimRug, 'A colorful woven area rug with fringe');
const lemonsSprayP = p(lemonsSpray, 'Lemons beside a glass spray bottle of homemade cleaner');
const livingRoomP = p(livingRoom, 'A bright living room with a sofa, rug, and coffee table');
const livingRoomRugP = p(livingRoomRug, 'A living room with a gray sofa over a light area rug');
const manVacuumingRugP = p(manVacuumingRug, 'A man vacuuming a striped rug in a colorful living room');
const microphoneP = p(microphone, 'A studio microphone');
const milkSplashP = p(milkSplash, 'A drink splashing as it spills');
const nailPolishP = p(nailPolish, 'Bottles of nail polish');
const officeCarpetP = p(officeCarpet, 'A cleaner in yellow gloves vacuuming an office carpet');
const oilCruetP = p(oilCruet, 'A glass bottle of cooking oil on a table');
const oilPouringP = p(oilPouring, 'Oil pouring from a spout');
const orangeSectionalP = p(orangeSectional, 'A tan sectional sofa on a patterned area rug');
const paperTowelSprayP = p(paperTowelSpray, 'A roll of paper towels and a spray bottle of cleaner');
const polishDripsP = p(polishDrips, 'Nail polish dripping down the side of a block');
const puppyMatP = p(puppyMat, 'A small puppy lying on a colorful woven rug');
const robotVacuumP = p(robotVacuum, 'A robot vacuum picking up crumbs from a floor');
const rolledRugP = p(rolledRug, 'A patterned area rug, partly rolled up');
const sageTilesP = p(sageTiles, 'Close-up of sage green and white square tiles and grout lines');
const shibaRugP = p(shibaRug, 'A dog asleep on a rug');
const sofaRedRugP = p(sofaRedRug, 'A gray sofa above a red patterned area rug in a bright living room');
const spilledMugP = p(spilledMug, 'A tipped-over mug with a drink spilled across a table');
const steamTileP = p(steamTile, 'A steam cleaner releasing hot steam on a tiled wall');
const tiledKitchenP = p(tiledKitchen, 'Morning sun across a tiled kitchen floor');
const vacuumConfettiP = p(vacuumConfetti, 'A vacuum cleaner picking up confetti from a carpet');
const vacuumDogSofaP = p(vacuumDogSofa, 'A person vacuuming while a dog watches from the sofa');
const vacuumOttomanP = p(vacuumOttoman, 'A person in gloves vacuuming a gray upholstered ottoman');
const vacuumRugSneakersP = p(vacuumRugSneakers, 'A vacuum cleaner on a patterned rug next to a pair of sneakers');
const vacuumingLivingRoomP = p(vacuumingLivingRoom, 'A woman vacuuming the floor of a sunny room');
const wetVacuumP = p(wetVacuum, 'A floor cleaner washing a light floor');
const whiteSectionalP = p(whiteSectional, 'A white sectional sofa in a sunny living room');
const whiteTileGroutP = p(whiteTileGrout, 'Close-up of white tiles and grout lines');
const womanVacuumingP = p(womanVacuuming, 'A woman vacuuming a bright living room');
const yellowSprayP = p(yellowSpray, 'A gloved hand holding a yellow spray bottle');

export const BLOG_PHOTOS: Record<string, { cover: BlogPhoto; body: BlogPhoto[] }> = {
  'the-benefits-of-professional-tile-cleaning': { cover: tiledKitchenP, body: [whiteTileGroutP] },
  'why-fast-pet-stain-removal-is-important': { cover: dogBlueRugP, body: [paperTowelSprayP, catPatternedRugP] },
  'jacsonville-wwrj-27': { cover: microphoneP, body: [livingRoomP] },
  'the-importance-of-tile-cleaning': { cover: hexTileFloorP, body: [bathroomTileP] },
  'importance-of-regular-carpet-cleaning': { cover: vacuumConfettiP, body: [sofaRedRugP, manVacuumingRugP] },
  'the-importance-of-upholstery-cleaning': { cover: greenSofaP, body: [vacuumOttomanP, greenSofaPillowP] },
  'member-of-the-nassau-county-chamber-of-commerce': { cover: handshakeP, body: [handshakeOutdoorsP] },
  'how-to-clean-and-sanitize-your-carpet': { cover: carpetCleanerSuitP, body: [gloveSprayP, womanVacuumingP] },
  'what-are-the-merits-of-using-hot-water-in-carpet-cleaning': { cover: steamTileP, body: [wetVacuumP] },
  'cleaning-your-carpets-how-to-know-if-theyre-actually-clean': { cover: rolledRugP, body: [catTanCarpetP] },
  'how-to-remove-juice-stains-from-carpet': { cover: spilledMugP, body: [paperTowelSprayP] },
  'how-to-remove-nail-polish-from-carpet': { cover: polishDripsP, body: [nailPolishP] },
  'mistakes-you-should-avoid-when-cleaning-your-carpet': { cover: lemonsSprayP, body: [vacuumRugSneakersP] },
  'how-to-remove-oil-from-carpet': { cover: oilCruetP, body: [oilPouringP] },
  'how-to-remove-food-stains-from-carpet': { cover: kidsTableP, body: [yellowSprayP] },
  'upholstery-cleaning-tips': { cover: beigeSofaP, body: [chesterfieldP, blueLoveseatP] },
  'the-secret-to-removing-a-pet-stain-on-carpet': { cover: dogColorfulRugP, body: [puppyMatP] },
  'tips-in-cleaning-up-baby-food-on-the-carpet': { cover: babyHighChairP, body: [childEatingP] },
  'tips-to-keeping-your-tile-floors-clean': { cover: bathroomVanityP, body: [sageTilesP, grayTilesP] },
  'importance-of-cleaning-spills-quickly-and-effectively-on-your-carpet': { cover: milkSplashP, body: [gloveSprayP] },
  'common-mistakes-made-when-vacuuming-carpet': { cover: vacuumingLivingRoomP, body: [dogByVacuumP] },
  'ways-to-remove-hair-gel-from-carpet': { cover: kilimRugP, body: [paperTowelSprayP] },
  'household-items-that-you-can-use-to-clean-your-carpet': { cover: bakingSodaP, body: [lemonsSprayP] },
  'the-perks-of-hiring-a-professional-carpet-cleaning-service': { cover: officeCarpetP, body: [orangeSectionalP] },
  'top-8-tips-for-carpet-care-and-maintenance': { cover: livingRoomRugP, body: [whiteSectionalP] },
  'pet-stain-removal-tips-for-carpet-cleaning': { cover: catGrayCarpetP, body: [grayCatP] },
  'mans-best-friend': { cover: shibaRugP, body: [dalmatianP] },
  'the-myth-of-the-vacuum': { cover: vacuumDogSofaP, body: [robotVacuumP] },
};
