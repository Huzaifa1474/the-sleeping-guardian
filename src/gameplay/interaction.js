import { SECRETS } from '../config/constants.js';
import { STATE, getPlayerName, unlockGuardianMemory, saveGameProgress } from '../config/state.js';
import { AudioEngine } from '../core/audio.js';
import { updateStarHUD, showToast, markTutorialStep } from '../ui/hud.js';
import { openDialogueBox } from '../ui/dialogue.js';
import { baobabMeshGroup } from '../world/secrets.js';
import { awakenTheGuardian } from './story.js';

export let activeNearbySecret = null;

export function checkInteractiveSecrets(player) {
  let closest = null;
  let minDist = 3.85;

  for (let i = 0; i < SECRETS.length; i++) {
    const s = SECRETS[i];
    if (s.id === 'dream_altar' && !STATE.inDreamWorld) continue;
    if (s.id !== 'dream_altar' && STATE.inDreamWorld) continue;
    const d = Math.hypot(player.pos.x - s.x, player.pos.z - s.z);
    if (d < minDist) {
      minDist = d;
      closest = s;
    }
  }

  activeNearbySecret = closest;
  const promptEl = document.getElementById('interact-prompt');
  const reticleDot = document.getElementById('reticle-dot');

  if (closest && !STATE.inDialogue && !STATE.paused && !STATE.photoMode) {
    if (promptEl) {
      promptEl.classList.remove('hidden');
      const titleEl = document.getElementById('interact-title');
      if (titleEl) titleEl.textContent = closest.title;
      let sub = closest.found ? 'Press E to revisit' : 'Press E to discover star secret';
      if (closest.id === 'fox' && STATE.foxVisits < 3) {
        sub = `Press E to sit quietly (${STATE.foxVisits}/3 visits to tame)`;
      } else if (closest.id === 'guardian_hand' && STATE.starsFoundCount >= 10 && !STATE.guardianAwakened) {
        sub = 'Press E to touch the Guardian’s hand and wake it!';
      }
      const subEl = document.getElementById('interact-subtitle');
      if (subEl) subEl.textContent = sub;
    }
    if (reticleDot) reticleDot.style.transform = 'scale(1.85)';
  } else {
    if (promptEl) promptEl.classList.add('hidden');
    if (reticleDot) reticleDot.style.transform = 'scale(1)';
  }
}

export function awardCoreStar(secret) {
  if (!secret.found && secret.isCoreStar) {
    secret.found = true;
    STATE.starsFoundCount++;
    AudioEngine.playStarChime();
    showToast(`✦ Star ${STATE.starsFoundCount} of 10 Lit: ${secret.title} ✦`);
    updateStarHUD();
    saveGameProgress(showToast, true);
  } else if (!secret.found) {
    secret.found = true;
    AudioEngine.playStarChime();
    updateStarHUD();
    saveGameProgress(showToast, true);
  }
}

export function triggerInteraction() {
  if (!activeNearbySecret || STATE.inDialogue) return;
  markTutorialStep('interact');
  const s = activeNearbySecret;
  const n = getPlayerName();

  switch (s.id) {
    case 'biplane':
      if (!s.found) {
        awardCoreStar(s);
        openDialogueBox({
          speaker: 'The Biplane in the Clover',
          lines: [
            `Your wooden propeller still turns lazily in the hill breeze, ${n}, though the landing wheels are tucked deep in sweet clover.`,
            `A note penciled on the dashboard reads: “Do not hurry to mend the wings, ${n}. Sometimes a pilot only finds the true sky after landing.”`
          ]
        });
      } else {
        openDialogueBox({
          speaker: 'The Biplane in the Clover',
          lines: [
            STATE.questsCompleted.compass
              ? `With your brass compass set back in the cockpit, ${n}, the needle points not north, but straight toward the Guardian’s heart.`
              : `The linen wings hum in the wind, ${n}. Perhaps your brass compass is resting somewhere along the western slope.`
          ]
        });
      }
      break;

    case 'hat_stone':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Hat-Shaped Stone',
        lines: [
          `From a distance it looks like an ordinary felt hat dropped by a giant, ${n}.`,
          `Yet as you kneel beside the warm rock, ${n}, you see the unmistakable curve of a boa constrictor peacefully digesting an elephant. What matters most is always invisible to the hurried eye.`
        ]
      });
      break;

    case 'baobab':
      if (!s.found) {
        STATE.baobabPulled = true;
        awardCoreStar(s);
        openDialogueBox({
          speaker: 'The Baobab Sprout',
          lines: [
            `You gently loosen the tangled roots so they will not split the small stone path, ${n}.`,
            `Given space and gentle sunlight, ${n}, even a stubborn sprout can grow into a kindly shelter for birds.`
          ]
        });
      } else {
        STATE.baobabStage = Math.min(2, STATE.baobabStage + 1);
        if (baobabMeshGroup) {
          const sc = 1 + STATE.baobabStage * 0.95;
          baobabMeshGroup.scale.set(sc, sc, sc);
        }
        unlockGuardianMemory(2, showToast);
        openDialogueBox({
          speaker: 'The Growing Baobab',
          lines: [
            `You pour a handful of morning dew around the roots, ${n}, and the branches stretch higher into the warm wind.`,
            `Its leaves whisper an old memory of the Guardian sheltering every seedling on this hill, ${n}.`
          ]
        });
      }
      break;

    case 'fox':
      STATE.foxVisits++;
      if (STATE.foxVisits === 1) {
        openDialogueBox({
          speaker: 'The Wild Fox (Visit 1 of 3)',
          lines: [
            `The fox watches you from behind a clump of daisies, ${n}, its pointed ears twitching in the breeze.`,
            `“Do not come too close all at once, ${n},” its quiet eyes seem to say. “Sit in the grass a little while, and visit me two more times.”`
          ]
        });
      } else if (STATE.foxVisits === 2) {
        openDialogueBox({
          speaker: 'The Wild Fox (Visit 2 of 3)',
          lines: [
            `The fox steps a little nearer today, ${n}, sniffing the wind that carries your footsteps.`,
            `“If you come back just once more, ${n}, my heart will know the sound of your step from every other step in the world.”`
          ]
        });
      } else {
        awardCoreStar(s);
        STATE.foxFollowing = true;
        unlockGuardianMemory(3, showToast);
        openDialogueBox({
          speaker: 'Your Friend the Fox',
          lines: [
            `The fox brushes its warm cheek against your hand, ${n}, and a star lights up in the sky above.`,
            `“Now you are unique in all the world to me, ${n}, and I will walk quietly beside you across the stone bridges.”`
          ]
        });
      }
      break;

    case 'rose':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Rose Under Glass',
        lines: [
          `You straighten the crystal dome so the strong gusts cannot chill her crimson petals, ${n}.`,
          `“It is the time you have given to your rose that makes her so important, ${n},” the wind murmurs through the clover.`
        ]
      });
      break;

    case 'sheep':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Little Sheep',
        lines: [
          STATE.questsCompleted.sheepBell
            ? `The little sheep rings the silver bell you returned, ${n}, bleating contentedly as the clouds drift by.`
            : `The woolly lamb nuzzles your palm, ${n}. It seems to have dropped its tiny silver bell somewhere near the eastern edge of the hill.`
        ]
      });
      break;

    case 'empty_box':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Box with Three Air Holes',
        lines: [
          `You peer through one of the three round air holes, ${n}. Inside is a warm, quiet dusk.`,
          `“The sheep you asked for is fast asleep inside, ${n}, along with every hope you were afraid you had lost.”`
        ]
      });
      break;

    case 'tapir':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Dream-Eating Tapir',
        lines: [
          STATE.questsCompleted.forestDream
            ? `Having tasted the silver forest dream you brought back, ${n}, the tapir hums a low, peaceful lullaby.`
            : `The black-and-white tapir wiggles its soft snout, ${n}. “I only eat heavy dreams so sleepers may wake light-hearted, ${n}. There is a lost dream drifting in the Whispering Forest to the west.”`
        ]
      });
      break;

    case 'shoebill':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Contemplative Shoebill',
        lines: [
          `For three whole days the tall slate-blue bird has not moved a single feather, ${n}.`,
          `At last it clacks its great bill once and whispers: “I was wondering, ${n}, whether the clouds move past the hill, or whether the hill sails through the clouds.”`
        ]
      });
      break;

    case 'guardian_hand':
      if (!s.found) {
        awardCoreStar(s);
        unlockGuardianMemory(1, showToast);
        if (STATE.starsFoundCount >= 10) {
          openDialogueBox({
            speaker: 'The Sleeping Guardian’s Hand',
            lines: [
              `You rest your palm against the cool, moss-covered fingers of the ancient robot, ${n}, lighting the tenth star.`,
              `All ten stars are now awake in your journal, ${n}. Touch its hand once more to wake the Guardian from its long slumber.`
            ]
          });
        } else {
          openDialogueBox({
            speaker: 'The Sleeping Guardian’s Hand',
            lines: [
              `You place your hand upon the robot’s stubby, moss-velvet fingers, ${n}. Beneath the cool stone, a faint clockwork pulse answers your warmth.`,
              `Gather all ten stars scattered across the hill, ${n} (${STATE.starsFoundCount}/10 found), then touch its hand again to wake it.`
            ]
          });
        }
      } else if (STATE.starsFoundCount >= 10 && !STATE.guardianAwakened) {
        awakenTheGuardian();
      } else if (STATE.guardianAwakened) {
        openDialogueBox({
          speaker: 'The Awakened Guardian',
          lines: [
            `The Guardian tilts its big warm golden eyes toward you, ${n}, its red ribbon fluttering happily in the breeze.`,
            `“Thank you for remembering me, ${n}. Whenever you are ready, press Key 5 or visit the Dream Sanctuary above to choose what our sky shall become.”`
          ]
        });
      } else {
        openDialogueBox({
          speaker: 'The Sleeping Guardian’s Hand',
          lines: [
            `The ancient robot breathes softly in its sleep, ${n}. Find the remaining ${10 - STATE.starsFoundCount} star(s) on the hill and touch its hand again.`
          ]
        });
      }
      break;

    case 'sheep_bell':
      awardCoreStar(s);
      STATE.questsCompleted.sheepBell = true;
      openDialogueBox({
        speaker: 'The Silver Flock Bell',
        lines: [`Tucked beneath a golden dandelion, ${n}, you find the little sheep’s silver bell. Its clear ring carries across the meadow.`]
      });
      break;

    case 'pilot_compass':
      awardCoreStar(s);
      STATE.questsCompleted.compass = true;
      openDialogueBox({
        speaker: 'The Pilot’s Brass Compass',
        lines: [`Inside the leather case is your own handwriting from long ago, ${n}: “Follow the cumulus sea until you see a red ribbon in the wind.”`]
      });
      break;

    case 'whisper_tree':
      awardCoreStar(s);
      unlockGuardianMemory(6, showToast);
      openDialogueBox({
        speaker: 'The Whispering Elder Tree',
        lines: [
          `As the wind passes through its emerald boughs, the tree sighs with relief, ${n}.`,
          `“For a hundred years I tried to recall the name of the traveler who would wake the hill, ${n}. Now the leaves can sing it again: ${n}.”`
        ]
      });
      break;

    case 'forest_dream':
      awardCoreStar(s);
      STATE.questsCompleted.forestDream = true;
      unlockGuardianMemory(7, showToast);
      openDialogueBox({
        speaker: 'The Lost Forest Dream',
        lines: [`A gentle vision of silver rain and fireflies curls into your hands, ${n}, ready to be shared with the Malayan tapir.`]
      });
      break;

    case 'windmill_1':
    case 'windmill_2':
    case 'windmill_3':
      if (!s.found) {
        awardCoreStar(s);
        STATE.windmillsRepaired++;
        if (STATE.windmillsRepaired >= 3) {
          STATE.chapter = Math.max(STATE.chapter, 3);
          unlockGuardianMemory(4, showToast);
        }
        updateStarHUD();
        openDialogueBox({
          speaker: s.title,
          lines: [
            `You release the wooden brake lever, ${n}, and the cloth sails catch the hilltop wind (${STATE.windmillsRepaired}/3 windmills turning).`,
            `Across the valley, the cloud currents and distant sky-train viaduct glow brighter, ${n}.`
          ]
        });
      } else {
        openDialogueBox({
          speaker: s.title,
          lines: [`The cloth sails turn steadily in the breeze, ${n}, singing a low wooden harmony with the wind.`]
        });
      }
      break;

    case 'observatory_scope':
      awardCoreStar(s);
      STATE.observatoryRepaired = true;
      STATE.chapter = Math.max(STATE.chapter, 4);
      unlockGuardianMemory(5, showToast);
      updateStarHUD();
      openDialogueBox({
        speaker: 'The Great Brass Telescope',
        lines: [
          `You align the crystal lens with the evening stars, ${n}. Through the eyepiece shines a memory of the Guardian’s makers.`,
          `They built the robot not as a machine of war, ${n}, but as a patient gardener to watch over the living hill while they sailed the stars.`
        ]
      });
      break;

    case 'village_gardener':
      awardCoreStar(s);
      STATE.villageRestoredCount++;
      openDialogueBox({
        speaker: 'Lina the Cloud Gardener & Soren',
        lines: [
          `“Welcome to the Cloud Village, ${n},” says Lina, tying a brass wind chime to the pavilion railing.`,
          `“Whenever the Guardian’s red ribbon dances on the summit, ${n}, we know the sky will hold us safely.”`
        ]
      });
      break;

    case 'ruins_mural':
      awardCoreStar(s);
      STATE.ruinsSolved = true;
      unlockGuardianMemory(8, showToast);
      openDialogueBox({
        speaker: 'The Ancient Mural of Ten Stars',
        lines: [
          `You brush the cloud-moss from the carved mural, ${n}. Ten constellations encircle the figure of a chubby robot and a traveler.`,
          `The inscription reads: “The ten stars are not distant suns, ${n}—they are ten acts of gentleness that teach a sleeping heart why the world is worth waking for.”`
        ]
      });
      break;

    case 'dream_altar':
      awardCoreStar(s);
      const endingModal = document.getElementById('ending-modal');
      if (endingModal) endingModal.classList.remove('hidden');
      break;

    case 'lighthouse_beacon':
      awardCoreStar(s);
      AudioEngine.playLighthouseBell();
      unlockGuardianMemory(9, showToast);
      openDialogueBox({
        speaker: 'The Starfall Lighthouse Beacon',
        lines: [
          `You step into the lantern room as the great brass beacon turns lazily, ${n}. Its golden beam sweeps over the sea of cumulus billows.`,
          `A handwritten plaque beside the prism reads: “To whoever tends the light: no traveler in the sky is ever truly lost as long as someone keeps a warm lamp burning.”`,
          `A deep, resonant bell tolls across the archipelago, singing of ancient voyages.`
        ]
      });
      break;

    case 'keeper_astrolabe':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Sky-Keeper’s Astrolabe',
        lines: [
          `You gently rotate the interlocking brass rings, ${n}. They click into place, aligning the constellation of the Sleeping Guardian with the Great Viaduct.`,
          `“The islands do not drift aimlessly,” a faint inscribed poem whispers. “They follow the gentle breathing of the robot asleep upon the central hill.”`
        ]
      });
      break;

    case 'radiant_lotus':
      awardCoreStar(s);
      AudioEngine.playStarChime();
      unlockGuardianMemory(10, showToast);
      openDialogueBox({
        speaker: 'The Radiant Cloud Lotus',
        lines: [
          `Beneath the soaring glass arches of the conservatory, ${n}, a luminous turquoise-and-gold lotus floats on the fountain pool.`,
          `As your hand nears the water, a cloud of glowing pollen drifts into the air, chiming with high celestial overtones.`,
          `This flower was cultivated from a single seed left by the Guardian’s first garden.`
        ]
      });
      break;

    case 'botanist_log':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'Botanist’s Log & Pressed Star-Petals',
        lines: [
          `You turn the delicate parchment pages of the botanical journal, ${n}. Pressed between the sheets are glowing petals of star-clover and cloud-ferns.`,
          `The final entry reads: “We taught the stones to drink starlight so that even above the clouds, beauty would have a home.”`
        ]
      });
      break;

    case 'celestial_skiff':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'The Celestial Skiff “Zephyr”',
        lines: [
          `The slender wooden sky-boat rocks softly against its hemp mooring lines, ${n}, floating directly above the endless white sea.`,
          `Its crimson canvas sail carries a faded embroidery of the Guardian holding a fledgling bird.`,
          `One day, perhaps, the winds will rise again to carry dreamers across the horizon.`
        ]
      });
      break;

    case 'station_gramophone':
      awardCoreStar(s);
      AudioEngine.playGramophoneTune();
      openDialogueBox({
        speaker: 'Stationmaster’s Horn Gramophone',
        lines: [
          `You wind the brass crank and place the steel stylus upon the spinning vinyl disc, ${n}.`,
          `A sweet, crackling waltz melody rings out across the wooden boardwalk, mingling with the breeze and the distant chimes of the sky-train viaduct.`,
          `For a moment, the whole sky feels like a sunlit dance hall.`
        ]
      });
      break;

    case 'resonant_bowl':
      awardCoreStar(s);
      AudioEngine.playSingingBowl();
      openDialogueBox({
        speaker: 'Resonant Bronze Cloud-Bowl',
        lines: [
          `You draw the wooden striker around the rim of the hand-hammered singing bowl, ${n}.`,
          `A pure, deep fundamental tone vibrates through the floor of the pagoda, creating shimmering sound ripples that make the cloud sea below hum in harmony.`,
          `Your heart slows to the calm rhythm of the mountain.`
        ]
      });
      break;

    case 'cherry_tea_set':
      awardCoreStar(s);
      openDialogueBox({
        speaker: 'Steaming Jasmine Tea Under the Cherry Trees',
        lines: [
          `Two porcelain bowls sit on the low cedar table, ${n}, scented with steaming jasmine tea and scattered pink cherry blossom petals.`,
          `A quiet wind rustles the pagoda eaves. Across the table, an unseen host seems to offer you a cup and a peaceful place to rest your thoughts.`
        ]
      });
      break;
  }
}
