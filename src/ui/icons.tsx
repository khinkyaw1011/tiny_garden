import type { ReactNode } from 'react'
import type { AnimalId, IslandId, PlantId } from '../game/config'
import beach from './islands/beach.webp'
import candy from './islands/candy.webp'
import coral from './islands/coral.webp'
import desert from './islands/desert.webp'
import forest from './islands/forest.webp'
import jungle from './islands/jungle.webp'
import meadow from './islands/meadow.webp'
import sky from './islands/sky.webp'
import snow from './islands/snow.webp'
import star from './islands/star.webp'
import farm from './islands/farm.webp'
import blossom from './islands/blossom.webp'
import savanna from './islands/savanna.webp'
import dino from './islands/dino.webp'
import bush from './islands/bush.webp'
import lavender from './islands/lavender.webp'
import toy from './islands/toy.webp'
import crystal from './islands/crystal.webp'
import spooky from './islands/spooky.webp'
import space from './islands/space.webp'
import alpaca from './portraits/alpaca.webp'
import axolotl from './portraits/axolotl.webp'
import bat from './portraits/bat.webp'
import bear from './portraits/bear.webp'
import bee from './portraits/bee.webp'
import bird from './portraits/bird.webp'
import bunny from './portraits/bunny.webp'
import butterfly from './portraits/butterfly.webp'
import camel from './portraits/camel.webp'
import cat from './portraits/cat.webp'
import chick from './portraits/chick.webp'
import crab from './portraits/crab.webp'
import dolphin from './portraits/dolphin.webp'
import dragon from './portraits/dragon.webp'
import elephant from './portraits/elephant.webp'
import fennec from './portraits/fennec.webp'
import flamingo from './portraits/flamingo.webp'
import fox from './portraits/fox.webp'
import frog from './portraits/frog.webp'
import gecko from './portraits/gecko.webp'
import gummybear from './portraits/gummybear.webp'
import hamster from './portraits/hamster.webp'
import hedgehog from './portraits/hedgehog.webp'
import lamb from './portraits/lamb.webp'
import meerkat from './portraits/meerkat.webp'
import monkey from './portraits/monkey.webp'
import mouse from './portraits/mouse.webp'
import octopus from './portraits/octopus.webp'
import otter from './portraits/otter.webp'
import owl from './portraits/owl.webp'
import panda from './portraits/panda.webp'
import parrot from './portraits/parrot.webp'
import peacock from './portraits/peacock.webp'
import penguin from './portraits/penguin.webp'
import phoenix from './portraits/phoenix.webp'
import piglet from './portraits/piglet.webp'
import puppy from './portraits/puppy.webp'
import raccoon from './portraits/raccoon.webp'
import reindeer from './portraits/reindeer.webp'
import seahorse from './portraits/seahorse.webp'
import seal from './portraits/seal.webp'
import sloth from './portraits/sloth.webp'
import snail from './portraits/snail.webp'
import squirrel from './portraits/squirrel.webp'
import swan from './portraits/swan.webp'
import tiger from './portraits/tiger.webp'
import toucan from './portraits/toucan.webp'
import turtle from './portraits/turtle.webp'
import unicorn from './portraits/unicorn.webp'
import whale from './portraits/whale.webp'
import yeti from './portraits/yeti.webp'
import goat from './portraits/goat.webp'
import hen from './portraits/hen.webp'
import cow from './portraits/cow.webp'
import pony from './portraits/pony.webp'
import ducks from './portraits/ducks.webp'
import redpanda from './portraits/redpanda.webp'
import crane from './portraits/crane.webp'
import fawn from './portraits/fawn.webp'
import tanuki from './portraits/tanuki.webp'
import koi from './portraits/koi.webp'
import zebra from './portraits/zebra.webp'
import giraffe from './portraits/giraffe.webp'
import hippo from './portraits/hippo.webp'
import lion from './portraits/lion.webp'
import rhino from './portraits/rhino.webp'
import triceratops from './portraits/triceratops.webp'
import stegosaurus from './portraits/stegosaurus.webp'
import pterosaur from './portraits/pterosaur.webp'
import longneck from './portraits/longneck.webp'
import trex from './portraits/trex.webp'
import wombat from './portraits/wombat.webp'
import kookaburra from './portraits/kookaburra.webp'
import kangaroo from './portraits/kangaroo.webp'
import koala from './portraits/koala.webp'
import platypus from './portraits/platypus.webp'
import ladybug from './portraits/ladybug.webp'
import caterpillar from './portraits/caterpillar.webp'
import dragonfly from './portraits/dragonfly.webp'
import beetle from './portraits/beetle.webp'
import firefly from './portraits/firefly.webp'
import rubberduck from './portraits/rubberduck.webp'
import teddy from './portraits/teddy.webp'
import balloondog from './portraits/balloondog.webp'
import rockinghorse from './portraits/rockinghorse.webp'
import robot from './portraits/robot.webp'
import mole from './portraits/mole.webp'
import salamander from './portraits/salamander.webp'
import armadillo from './portraits/armadillo.webp'
import chinchilla from './portraits/chinchilla.webp'
import golem from './portraits/golem.webp'
import spider from './portraits/spider.webp'
import crow from './portraits/crow.webp'
import skunk from './portraits/skunk.webp'
import monster from './portraits/monster.webp'
import ghost from './portraits/ghost.webp'
import alien from './portraits/alien.webp'
import jellyfish from './portraits/jellyfish.webp'
import rover from './portraits/rover.webp'
import guineapig from './portraits/guineapig.webp'
import stardragon from './portraits/stardragon.webp'
import { farPlantArt } from './farPlantArt'

function Svg({ children, size = 24, viewBox = '0 0 24 24' }: { children: ReactNode; size?: number; viewBox?: string }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export const CoinIcon = ({ size = 22 }: { size?: number }) => (
  <Svg size={size}>
    <circle cx="12" cy="12" r="10" fill="#f2b84b" />
    <circle cx="12" cy="11.2" r="9.2" fill="#ffd873" />
    <path d="M12 16.5v-6M12 11.5c-3 0-4-1.6-4-3.7 2.4 0 4 1.1 4 3.7Zm0 0c0-2.6 1.6-3.7 4-3.7 0 2.1-1 3.7-4 3.7Z" fill="#fff3c4" stroke="#c98f2b" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
  </Svg>
)

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const AlbumIcon = () => (
  <Svg>
    <path {...line} d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Zm0 0v13" />
  </Svg>
)
export const SoundIcon = ({ muted }: { muted: boolean }) => (
  <Svg>
    <path {...line} fill="currentColor" d="M4 10v4h3l4 3.5v-11L7 10Z" />
    <path {...line} d={muted ? 'm15.5 9.5 5 5m0-5-5 5' : 'M15 9.5c1.3 1.4 1.3 3.6 0 5M17.8 7c2.8 2.8 2.8 7.2 0 10'} />
  </Svg>
)
export const ResetIcon = () => (
  <Svg>
    <path {...line} d="M5 12a7 7 0 1 0 2.3-5.2M5 4.5V8h3.5" />
  </Svg>
)

export const BoatIcon = () => (
  <Svg>
    <path {...line} d="M3.5 15.5h17c-.6 2.6-2.2 4-4.5 4h-8c-2.3 0-3.9-1.4-4.5-4ZM11.5 12.5v-9c-3.3 1.800-5.5 5-6 9Zm3 0V6c2.200 1.3 3.700 3.5 4 6.5Z" />
  </Svg>
)
export const HelpIcon = () => (
  <Svg>
    <path {...line} strokeWidth={2.6} d="M8 8.6c0-5.4 8.2-5.2 8.2-.2 0 3.1-4.1 3.2-4.1 6.3M12.1 19.3h.01" />
  </Svg>
)
export const DropIcon = ({ size = 24 }: { size?: number }) => (
  <Svg size={size}>
    <path d="M12 2.5c3.5 4.5 6.5 7.9 6.5 11.8a6.5 6.5 0 0 1-13 0C5.5 10.4 8.5 7 12 2.5Z" fill="#5fb4e8" />
    <path d="M8.6 14.2c0 2 1.2 3.3 2.9 3.7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
)
export const LockIcon = ({ size = 24 }: { size?: number }) => (
  <Svg size={size}>
    <path {...line} d="M8 11V8a4 4 0 0 1 8 0v3" />
    <rect x="5" y="11" width="14" height="9.5" rx="3" fill="currentColor" />
  </Svg>
)

const plantArt: Record<PlantId, ReactNode> = {
  ...farPlantArt,
  carrot: (
    <>
      <path d="M24 17c-3-7-8-9-12-9 1 5 4 9 12 11Zm0 0c-1-7 1-12 3-14 4 4 3 10-1 14Zm1 1c3-6 7-8 11-8-1 5-4 8-10 9Z" fill="#8cc98c" />
      <path d="M15 20c0-4 18-4 18 0 0 8-5 19-9 24-4-5-9-16-9-24Z" fill="#f7a868" />
      <path d="M17 26h5m4 5h4m-10 4h4" stroke="#e58d49" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  tulip: (
    <>
      <path d="M24 24v20" stroke="#7dbb7f" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 42c-8 0-11-6-11-13 7 1 11 6 11 13Zm0 0c8 0 11-6 11-13-7 1-11 6-11 13Z" fill="#8cc98c" />
      <path d="M14 7c4 1 6 3 7 5l3-7 3 7c1-2 3-4 7-5 2 11-1 19-10 19S12 18 14 7Z" fill="#f4a3bd" />
    </>
  ),
  strawberry: (
    <>
      <path d="M9 19c0-8 30-8 30 0 0 11-9 24-15 24S9 30 9 19Z" fill="#f28b8f" />
      <path d="M24 16c-6 4-10 2-13-1 4-4 8-4 13-1 5-3 9-3 13 1-3 3-7 5-13 1Zm0-2V6" fill="#8cc98c" stroke="#7dbb7f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M17 25v1m7-3v1m7 1v1m-11 6v1m8-1v1" stroke="#fff0cf" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  sunflower: (
    <>
      <path d="M24 28v17" stroke="#7dbb7f" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 43c-1-6-6-8-11-8 1 6 5 8 11 8Z" fill="#8cc98c" />
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} cx="24" cy="8" rx="4.2" ry="6.5" fill="#ffd873" transform={`rotate(${i * 36} 24 20)`} />
      ))}
      <circle cx="24" cy="20" r="8" fill="#b98a6d" />
    </>
  ),
  pumpkin: (
    <>
      <path d="M24 15c-1-5 1-8 5-9" stroke="#7dbb7f" strokeWidth="4" strokeLinecap="round" fill="none" />
      <ellipse cx="13" cy="28" rx="9" ry="13" fill="#f5a266" />
      <ellipse cx="35" cy="28" rx="9" ry="13" fill="#f5a266" />
      <ellipse cx="24" cy="28" rx="11" ry="15" fill="#f9b27c" />
    </>
  ),
  watermelon: (
    <>
      <path d="M5 17c0 14 8 24 19 24s19-10 19-24Z" fill="#6fb56c" />
      <path d="M8.5 17c0 11.5 6.5 20 15.5 20s15.5-8.5 15.5-20Z" fill="#f1f7d8" />
      <path d="M11 17c0 10 5.5 17 13 17s13-7 13-17Z" fill="#f5858c" />
      <path d="M18 21v2m6-2v2m6-2v2m-9 4v2m6-2v2" stroke="#5b4048" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  hibiscus: (
    <>
      <path d="M12 38c-6 0-9-4-9-9 6 0 9 3 9 9Zm24 0c6 0 9-4 9-9-6 0-9 3-9 9Z" fill="#8cc98c" />
      {Array.from({ length: 5 }, (_, i) => (
        <ellipse key={i} cx="24" cy="13" rx="8" ry="10" fill={i % 2 ? '#f79ab0' : '#f48aa3'} transform={`rotate(${i * 72} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="5.5" fill="#d05a7e" />
      <path d="m24 24 7-10" stroke="#ffe3a0" strokeWidth="3" strokeLinecap="round" />
      <path d="M31 14h.01M28 15h.01M32 17h.01" stroke="#ffc94d" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  pineapple: (
    <>
      <path d="M24 19c-4-4-10-5-13-3 2 4 7 6 13 5Zm0 0c4-4 10-5 13-3-2 4-7 6-13 5Zm0 0c-5-4-7-9-6-14 4 2 6 7 6 14Zm0 0c5-4 7-9 6-14-4 2-6 7-6 14Z" fill="#8cc98c" />
      <ellipse cx="24" cy="32" rx="11" ry="13.5" fill="#f8bd5c" />
      <path d="m16 24 15 17M14 31l11 13M22 20l12 14M32 24 17 41m17-10L23 44m3-24L14 34" stroke="#dc9438" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  coconut: (
    <>
      <path d="M22 44c0-10 0-16 4-25" stroke="#c39a72" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M26 18C20 8 11 8 5 15c8-1 14 0 21 3Zm0 0c6-10 14-9 18-2-7-1-12 0-18 2Zm0 0c-9 0-15 5-15 13 5-7 9-10 15-13Zm0 0c9 1 14 7 13 14-4-7-8-11-13-14Zm0 0c-3-6-2-11 3-14 2 6 1 10-3 14Z" fill="#7cc48a" />
      <circle cx="22" cy="22" r="4" fill="#a5714a" /><circle cx="29" cy="23" r="4" fill="#94623f" />
    </>
  ),
  snowdrop: (
    <>
      <path d="M17 44c0-14 0-24 9-33 4-3 8-1 8 5" stroke="#86bd8d" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M17 44C9 38 7 30 9 22c6 5 9 12 8 22Zm0 0c8-4 11-9 11-16-7 2-11 8-11 16Z" fill="#8cc9a0" />
      <path d="M34 15c-7 4-9 10-7 17 4-1 6-4 7-7 1 3 3 6 7 7 2-7 0-13-7-17Z" fill="#fff" stroke="#c9d8ea" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 26h4l-2 4Z" fill="#9fd18f" /><circle cx="34" cy="16" r="3" fill="#8cc48a" />
    </>
  ),
  holly: (
    <>
      <path d="M22 25c-3-4-3-6-7-6 0-4-2-5-6-5-1-3-3-5-6-6 0 4 0 6 2 9-1 4 0 6 3 7 1 4 3 5 7 4 3 2 5 1 7-3Zm4 0c3-4 3-6 7-6 0-4 2-5 6-5 1-3 3-5 6-6 0 4 0 6-2 9 1 4 0 6-3 7-1 4-3 5-7 4-3 2-5 1-7-3Z" fill="#5aa77e" />
      <circle cx="24" cy="26" r="6" fill="#ef5f69" /><circle cx="18" cy="35" r="6" fill="#f2747c" /><circle cx="30" cy="35" r="6" fill="#e9525d" />
      <path d="M22.5 24h.01M16.5 33h.01M28.5 33h.01" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  frostrose: (
    <>
      <path d="M24 28v17" stroke="#79b3a8" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 43c-7 0-11-4-11-10 7 0 11 4 11 10Zm0-3c6 0 10-3 10-9-6 0-10 3-10 9Z" fill="#8cc4b8" />
      <circle cx="24" cy="18" r="14" fill="#cfe6fc" />
      <path d="M11 14c2 8 7 12 13 12s11-4 13-12c2 10-4 18-13 18S9 24 11 14Z" fill="#b5d6f8" />
      <path d="M24 24c-5 0-8-3-8-7s4-7 8-7 7 3 7 6-3 5-6 5-4-2-4-4" stroke="#86abe8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </>
  ),
  pine: (
    <>
      <path d="M24 36v8" stroke="#a97f62" strokeWidth="6" strokeLinecap="round" />
      <path d="M24 8 14 20h4L9 30h5L6 39h36l-8-9h5l-9-10h4Z" fill="#62ad8d" stroke="#62ad8d" strokeWidth="2" strokeLinejoin="round" />
      <path d="m24 2 2 4 4.5.5-3.3 3 1 4.3L24 11.5l-4.2 2.3 1-4.3-3.3-3L22 6Z" fill="#ffd34d" />
      <path d="M20 21h.01M28 26h.01M18 33h.01M31 35h.01M24 31h.01" stroke="#ff9ac4" strokeWidth="4.5" strokeLinecap="round" />
    </>
  ),
  mushroom: (
    <>
      <path d="M17 26c1 6 0 11-2 15 4 3 14 3 18 0-2-4-3-9-2-15Z" fill="#fff0dc" />
      <path d="M16 27h16l-2 4H18Z" fill="#e9cfae" />
      <path d="M4 26C4 13 13 5 24 5s20 8 20 21c-6 3-34 3-40 0Z" fill="#ee6a58" />
      <path d="M17 15h.01M31 12h.01M36 21h.01M24 21h.01M11 22h.01" stroke="#fffaf0" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  grapes: (
    <>
      <path d="M24 13c0-4 2-7 5-9" stroke="#a07a50" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M24 13C19 5 11 5 6 9c2 1 2 3 1 6 3-1 5 0 6 3 3-3 7-4 11-5Z" fill="#9cc05a" />
      <path d="M14 20h.01M24 19h.01M34 20h.01M24 35h.01" stroke="#8a5fc0" strokeWidth="12" strokeLinecap="round" />
      <path d="M19 27h.01M29 27h.01M24 42h.01" stroke="#9a70cf" strokeWidth="11" strokeLinecap="round" />
      <path d="M12 18h.01M22 17h.01M32 18h.01M17 25h.01M27 25h.01M22 33h.01" stroke="#e6d6fb" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  corn: (
    <>
      <path d="M24 4c7 5 9 13 8 22-1 9-4 14-8 17-4-3-7-8-8-17-1-9 1-17 8-22Z" fill="#ffd35c" />
      <path d="M20 12h.01M24 10h.01M28 12h.01M19 18h.01M24 16h.01M29 18h.01M19 24h.01M24 22h.01M29 24h.01M24 28h.01" stroke="#eeb034" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 45C12 43 7 33 9 20c8 4 14 13 15 25Zm0 0c12-2 17-12 15-25-8 4-14 13-15 25Z" fill="#94bf5c" />
    </>
  ),
  apple: (
    <>
      <path d="M21 30h6l1 14h-8Z" fill="#b08160" />
      <path d="M24 4c6 0 10 4 11 8 6 1 9 6 8 11-1 6-7 9-12 8-4 3-10 3-14 0-5 1-11-2-12-8-1-5 2-10 8-11 1-4 5-8 11-8Z" fill="#a9c455" />
      <path d="M15 21h.01M26 13h.01M34 22h.01M24 27h.01" stroke="#ee5a55" strokeWidth="9" strokeLinecap="round" />
      <path d="M14 20h.01M25 12h.01M33 21h.01M23 26h.01" stroke="#ffd9d2" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  moonbell: (
    <>
      <path d="M14 45c0-14 0-26 8-34 5-4 10-2 10 4" stroke="#6bb8a8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M14 44C7 39 5 32 7 25c6 5 8 11 7 19Z" fill="#74c4b0" />
      <path d="M32 14c-6 1-8 6-8 12 0 4-2 6-5 8 3 1 5 0 7 2 3-1 4 1 6 1s3-2 6-1c2-2 4-1 7-2-3-2-5-4-5-8 0-6-2-11-8-12Z" fill="#a9c6fb" />
      <circle cx="32" cy="37" r="4" fill="#ffe795" /><circle cx="32" cy="15" r="3.5" fill="#6bb8a8" />
    </>
  ),
  lantern: (
    <>
      <path d="M9 44C9 26 12 12 26 8c6-1 8 2 8 6" stroke="#6bb8a8" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M11 28C4 28 2 23 3 18c6 1 9 5 8 10Zm4-13c-2-6 1-10 6-11 1 5-1 9-6 11Z" fill="#74c4b0" />
      <path d="M34 14c9 3 12 11 9 18-2 5-6 6-9 10-3-4-7-5-9-10-3-7 0-15 9-18Z" fill="#ff9a50" />
      <path d="M34 15c4 7 4 18 0 26-4-8-4-19 0-26Z" fill="#ffcf73" />
      <circle cx="34" cy="14" r="3" fill="#6bb8a8" />
    </>
  ),
  starflower: (
    <>
      <path d="M24 26v19" stroke="#6bb8a8" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 43c-7 0-11-4-11-9 7 0 11 4 11 9Zm0-2c6 0 10-3 10-8-6 0-10 3-10 8Z" fill="#74c4b0" />
      <path d="m24 3 5.5 11 12.5 2-9 9 2 12L24 31l-11 6 2-12-9-9 12.5-2Z" fill="#ffd95c" stroke="#ffd95c" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="24" cy="20" r="6" fill="#fff5c8" />
    </>
  ),
  moontree: (
    <>
      <path d="M21 32h6l1 12h-8Z" fill="#cfc3ee" />
      <path d="M24 13c5 0 9 3 10 7 5 1 8 5 7 9-1 5-6 7-10 6-4 2-10 2-14 0-4 1-9-1-10-6-1-4 2-8 7-9 1-4 5-7 10-7Z" fill="#a993ef" />
      <path d="M27 1c-5 0-8 3-8 7s4 7 9 6c-3-1-5-3-5-6s1-5 4-7Z" fill="#ffd95c" />
      <path d="M15 27h.01M24 22h.01M33 27h.01M25 31h.01" stroke="#fff0b0" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  gumdrop: (
    <>
      <path d="M24 26v18M24 40c-5 0-9-3-9-8 5 0 9 3 9 8Zm0-3c5 0 9-3 9-7-5 0-9 2-9 7Z" stroke="#7fcfa0" strokeWidth="3" strokeLinecap="round" fill="#8fdcb0" />
      <path d="M5 27c0-9 3-14 8-14s8 5 8 14c0 3-16 3-16 0Z" fill="#a8e27a" /><path d="M27 27c0-9 3-14 8-14s8 5 8 14c0 3-16 3-16 0Z" fill="#8fc8ff" /><path d="M14 20C14 9 18 3 24 3s10 6 10 17c0 4-20 4-20 0Z" fill="#ff7fa8" />
      <path d="M21 10h.01M27 13h.01M22 17h.01M11 21h.01M37 20h.01" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  lollipop: (
    <>
      <path d="M24 26v19" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" /><path d="M24 45c-7 0-10-4-10-9 6 0 10 4 10 9Zm0-2c6 0 9-3 9-8-6 0-9 3-9 8Z" fill="#8fdcb0" />
      <circle cx="24" cy="17" r="14.5" fill="#ff8fb3" /><path d="M24 17c0-3 5-3 5 1 0 6-10 6-10-1 0-9 15-9 15 1 0 9-9 12-15 10" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    </>
  ),
  cupcake: (
    <>
      <path d="M10 27h28l-4 17H14Z" fill="#8fc8ff" /><path d="m17 28 2 15M24 28v15M31 28l-2 15" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 28c-3-5 1-9 5-9-1-6 4-8 7-8 1-4 7-4 8 0 4 0 8 2 7 8 4 0 8 4 5 9-3 3-29 3-32 0Z" fill="#ffb0cd" /><path d="M13 20c5 3 16 3 21 0" stroke="#ff8fb3" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <circle cx="24" cy="7.5" r="4.5" fill="#ef4f66" /><path d="M15 25h.01M23 25h.01M32 25h.01M20 16h.01M29 16h.01" stroke="#ffe27a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  cottoncandy: (
    <>
      <path d="M21 28h6l-1 17h-4Z" fill="#fff" /><path d="m21 33 6-2m-6 7 5-2m-4 7 4-2" stroke="#ff9cc0" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 3c6 0 9 4 9 8 5 0 8 4 7 9-1 6-6 9-11 8-3 3-8 3-11 0-5 1-10-3-10-9 0-4 3-8 7-8 0-4 4-8 9-8Z" fill="#ffc0da" /><path d="M16 21c1-3 5-4 7-2m4-6c2-2 5-1 6 1" stroke="#ff9cc4" strokeWidth="2.6" strokeLinecap="round" fill="none" /><path d="M31 24h.01M18 12h.01" stroke="#b9dcff" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  banana: (
    <>
      <path d="M36 5c3 14-3 29-22 34-4 1-6-1-5-3 13-4 20-15 20-29Z" fill="#ffd84a" /><path d="M40 8c4 14 0 28-15 35-4 1-6 0-5-2C31 34 36 22 34 8Z" fill="#ffc933" />
      <path d="M29 7c2-3 9-4 12 0" stroke="#8a6a3c" strokeWidth="5" strokeLinecap="round" fill="none" /><path d="M11 38h.01M22 42h.01" stroke="#7a5a38" strokeWidth="3.6" strokeLinecap="round" />
    </>
  ),
  orchid: (
    <>
      <path d="M12 45C10 28 14 14 28 12" stroke="#5fae5a" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M12 45C4 42 2 34 5 29c6 3 8 9 7 16Z" fill="#6cc26a" />
      <path d="M29 17c-5-9 1-14 4-14s8 5 2 14c9-4 13 1 12 5-1 3-8 5-13 0 4 7 1 12-2 12s-7-5-3-12c-6 4-12 2-12-2 0-3 5-8 12-3Z" fill="#e58ae0" /><path d="M32 21c-4 1-5 6 0 9 5-3 4-8 0-9Z" fill="#a33fae" /><circle cx="32" cy="19" r="3" fill="#ffe27a" />
    </>
  ),
  dragonfruit: (
    <>
      <path d="M24 5c10 3 15 12 14 22-1 9-7 16-14 16S11 36 10 27C9 17 14 8 24 5Z" fill="#f5508c" />
      <path d="M24 12C20 8 20 4 23 1c4 3 4 7 1 11Zm-11 9C8 20 5 17 5 13c5 0 8 4 8 8Zm22 0c5-1 8-4 8-8-5 0-8 4-8 8ZM12 33c-5 1-8-1-9-5 5-1 9 1 9 5Zm24 0c5 1 8-1 9-5-5-1-9 1-9 5Z" fill="#8fd45e" />
      <ellipse cx="24" cy="27" rx="9.5" ry="11.5" fill="#fff" /><path d="M20 21h.01M27 20h.01M24 26h.01M19 29h.01M29 28h.01M23 33h.01M28 34h.01" stroke="#4a3f48" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  cacao: (
    <>
      <path d="M20 12C12 12 5 9 4 3c8-1 15 2 16 9Zm3 0c2-7 9-10 17-8-1 7-8 10-17 8Z" fill="#6cc26a" />
      <path d="M22 9c12 2 19 11 18 22-1 8-6 13-11 14-9-3-16-11-16-21 0-7 4-12 9-15Z" fill="#d9793f" /><path d="M24 11c-3 9-1 23 5 33M27 12c6 7 9 18 6 29M20 13c-5 8-3 17 2 24" stroke="#b85a2c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </>
  ),
  cactus: (
    <>
      <path d="M19 45V16a5.5 5.5 0 0 1 11 0v29Z" fill="#5fb57d" /><path d="M20 33h-6c-4 0-6-3-6-7v-4M29 29h6c4 0 6-3 6-7v-3" stroke="#5fb57d" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M24.5 15v29M8 23v3m33-6v3" stroke="#8dd6a0" strokeWidth="1.8" strokeLinecap="round" /><path d="M24.5 13c-7 0-8-5-7-8 2-1 4 0 5 1 0-3 1-4 2.5-5 1.5 1 2.5 2 2.5 5 1-1 3-2 5-1 1 3 0 8-8 8Z" fill="#ff7fae" />
    </>
  ),
  aloe: (
    <>
      <path d="M24 26V6" stroke="#cf7a4a" strokeWidth="2.8" strokeLinecap="round" /><path d="M20 6c1-3 7-3 8 0l1 5c-3 2-7 2-10 0Zm-1 7h10l1 5c-3 2-9 2-12 0Z" fill="#ff9a5c" />
      <path d="M24 45C17 40 16 30 18 20c5 6 8 15 6 25Zm0 0c7-5 8-15 6-25-5 6-8 15-6 25Zm0 0C14 44 7 37 4 27c9 2 17 9 20 18Zm0 0c10-1 17-8 20-18-9 2-17 9-20 18Zm0 0C16 47 9 46 3 41c7-3 15-2 21 4Zm0 0c8 2 15 1 21-4-7-3-15-2-21 4Z" fill="#74c69a" stroke="#4fa57c" strokeWidth="1" />
    </>
  ),
  desertrose: (
    <>
      <path d="M18 45c-6-3-5-10 1-12 1-5 9-5 10 0 6 2 7 9 1 12Z" fill="#c79a78" /><path d="M20 34c-2-4-4-6-7-7m15 7c1-4 3-6 6-8M24 32v-9" stroke="#b5876a" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <g fill="#ff6f96"><circle cx="24" cy="6.5" r="4.5" /><circle cx="17.5" cy="11.5" r="4.5" /><circle cx="30.5" cy="11.5" r="4.5" /><circle cx="20" cy="18.5" r="4.5" /><circle cx="28" cy="18.5" r="4.5" /></g><circle cx="24" cy="13" r="4" fill="#fff0c0" />
      <g fill="#ff95b2"><circle cx="9" cy="24" r="5" /><circle cx="38" cy="23" r="5" /></g><path d="M9 24h.01M38 23h.01" stroke="#fff0c0" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  datepalm: (
    <>
      <path d="M23 44c0-9 0-16 2-24" stroke="#b98a5e" strokeWidth="5.5" strokeLinecap="round" fill="none" /><path d="M21 40h5M21 34h5M22 28h5" stroke="#94673f" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M25 17C19 7 10 7 4 14c8-1 14 0 21 3Zm0 0c6-10 15-9 19-2-7-1-12 0-19 2Zm0 0c-9 0-15 4-16 12 5-6 10-9 16-12Zm0 0c9 1 15 5 15 13-5-7-9-10-15-13Zm0 0c-3-6-2-12 3-15 3 6 1 11-3 15Z" fill="#6fbf6c" />
      <path d="M18 25h.01M16 30h.01M20 30h.01M32 25h.01M34 30h.01M30 30h.01" stroke="#c2622f" strokeWidth="5.5" strokeLinecap="round" />
    </>
  ),
  seaweed: (
    <>
      <path d="M24 45c-5-6 4-10 0-17s4-10 0-17 2-8 2-9" stroke="#37b18c" strokeWidth="5.5" strokeLinecap="round" fill="none" /><path d="M13 45c-4-5 3-9 0-14s2-7 1-11M35 45c4-5-3-9 0-14s-2-8 0-13" stroke="#6fd3a5" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M29 13h.01M19 24h.01M29 34h.01M9 34h.01M39 32h.01" stroke="#ffd45e" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  anemone: (
    <>
      <path d="M13 44c-1-8 1-14 11-14s12 6 11 14Z" fill="#f58aa8" /><path d="M14 31C9 28 6 23 7 17m11 12c-3-5-5-11-4-18m10 18c0-7-1-13 0-20m6 20c3-5 5-11 4-18m0 20c5-3 8-8 7-14" stroke="#ff9ec4" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M7 16h.01M14 10h.01M24 8h.01M34 10h.01M41 16h.01" stroke="#fff0a6" strokeWidth="6.5" strokeLinecap="round" /><path d="M18 38h.01M24 36h.01M30 38h.01" stroke="#ffc6d6" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  coralbush: (
    <>
      <path d="M24 45V28m0 6c-8 0-12-5-12-12m12 6c8 0 12-6 12-13M24 28c-2-6-1-12 0-18M12 24c-4-1-6-4-6-8m6 4c0-4 1-7 3-9m21 6c3-1 6-4 6-8m-6 4c0-4-2-6-4-8" stroke="#ff7f6e" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M6 15h.01M15 10h.01M24 9h.01M32 5h.01M42 9h.01" stroke="#fff5ee" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  pearlshell: (
    <>
      <path d="M24 25C12 27 4 22 4 14 9 5 17 3 24 3s15 2 20 11c0 8-8 13-20 11Z" fill="#ffc4d8" /><path d="M24 24V6m-5 17L12 8m17 15 7-15M15 22 7 14m26 8 8-8" stroke="#f79dbd" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 45C12 45 4 38 4 29c12-4 28-4 40 0 0 9-8 16-20 16Z" fill="#ffb0cb" /><path d="M8 30c10-3 22-3 32 0" stroke="#fff0f5" strokeWidth="3.5" strokeLinecap="round" fill="none" /><circle cx="24" cy="25" r="7" fill="#fff" stroke="#e8dcf0" strokeWidth="1.2" /><circle cx="21.7" cy="22.6" r="2" fill="#ffe3ef" />
    </>
  ),
  cloudflower: (
    <>
      <path d="M24 28v17" stroke="#7fcfa8" strokeWidth="3" strokeLinecap="round" /><path d="M24 44c-7 0-10-4-10-9 6 0 10 4 10 9Zm0-2c6 0 9-3 9-8-6 0-9 3-9 8Z" fill="#97dfbb" />
      <path d="M24 3c5 0 7 3 7 6 5-1 9 3 8 7 3 3 1 9-4 9-2 4-8 5-11 2-3 3-9 2-11-2-5 0-7-6-4-9-1-4 3-8 8-7 0-3 2-6 7-6Z" fill="#fff" stroke="#cddcf5" strokeWidth="1.6" /><circle cx="24" cy="16.5" r="5" fill="#ffe08a" /><path d="M15 16c0-2 1-3 3-3m12 9c2 0 3-1 3-3" stroke="#c5d8f7" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  ),
  sunbloom: (
    <>
      <path d="M24 28v17" stroke="#7fcfa8" strokeWidth="3" strokeLinecap="round" /><path d="M24 44c-7 0-10-4-10-9 6 0 10 4 10 9Zm0-2c6 0 9-3 9-8-6 0-9 3-9 8Z" fill="#97dfbb" />
      <path d="M24 1v5m0 23v4M8 17H4m40 0h-4M12.5 5.5 15 8m18 18 2.5 2.5M35.5 5.5 33 8M15 26l-2.5 2.5" stroke="#ffb545" strokeWidth="4" strokeLinecap="round" /><circle cx="24" cy="17" r="10.5" fill="#ffd45e" /><path d="M20 16h.01M28 16h.01" stroke="#a8702c" strokeWidth="3" strokeLinecap="round" /><path d="M20.5 20c2 2 5 2 7 0" stroke="#a8702c" strokeWidth="1.9" strokeLinecap="round" fill="none" />
    </>
  ),
  crystalrose: (
    <>
      <path d="M24 30v15" stroke="#7fcfc0" strokeWidth="3" strokeLinecap="round" /><path d="M24 44c-7 0-10-4-10-9 6 0 10 4 10 9Zm0-2c6 0 9-3 9-8-6 0-9 3-9 8Z" fill="#94e0d2" />
      <path d="m24 2 11 5 5 10-6 11-10 4-10-4-6-11 5-10Z" fill="#bfe4ff" /><path d="m24 2-4 9-7-4m11-5 4 9 7-4M8 17l8 2 4-8h8l4 8 8-2M14 28l2-9 8 6 8-6 2 9M24 25v7" stroke="#8fb8f0" strokeWidth="1.7" strokeLinejoin="round" fill="none" /><path d="m20 11-4 8 8 6 8-6-4-8Z" fill="#d9c6ff" /><path d="M21 14h.01" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  rainbowtree: (
    <>
      <path d="M21 30h6l1 14h-8Z" fill="#f0d9ca" /><path d="M5 27a19 19 0 0 1 38 0" stroke="#ff8f9f" strokeWidth="4.5" fill="none" /><path d="M9.5 27a14.5 14.5 0 0 1 29 0" stroke="#ffd873" strokeWidth="4.5" fill="none" /><path d="M14 27a10 10 0 0 1 20 0" stroke="#8fdc9f" strokeWidth="4.5" fill="none" /><path d="M18.5 27a5.5 5.5 0 0 1 11 0" stroke="#8fc4ff" strokeWidth="4.5" fill="none" />
      <path d="M5 33c-5-1-5-8 1-8 1-4 8-4 9 0 5 0 5 7 0 8Zm28 0c-5-1-5-8 1-8 1-4 8-4 9 0 5 0 5 7 0 8Z" fill="#fff" stroke="#d6e2f7" strokeWidth="1.2" />
    </>
  ),
}

export const PlantIcon = ({ id, size = 48 }: { id: PlantId; size?: number }) => (
  <Svg size={size} viewBox="0 0 48 48">{plantArt[id]}</Svg>
)

/** Pictures of the real 3D models in `scene/AnimalModel.tsx`. Retake them if a model changes. */
const portraits: Record<AnimalId, string> = {
  bunny, butterfly, hedgehog, bird, mouse, fox,
  turtle, flamingo, parrot, crab, dolphin,
  penguin, reindeer, bear, owl, yeti,
  snail, raccoon, squirrel, piglet, dragon,
  lamb, bat, cat, axolotl, unicorn,
  hamster, puppy, bee, alpaca, gummybear,
  monkey, frog, toucan, sloth, tiger,
  camel, gecko, meerkat, fennec, elephant,
  seal, seahorse, octopus, otter, whale,
  chick, panda, peacock, swan, phoenix,
  goat, hen, cow, pony, ducks,
  redpanda, crane, fawn, tanuki, koi,
  zebra, giraffe, hippo, lion, rhino,
  triceratops, stegosaurus, pterosaur, longneck, trex,
  wombat, kookaburra, kangaroo, koala, platypus,
  ladybug, caterpillar, dragonfly, beetle, firefly,
  rubberduck, teddy, balloondog, rockinghorse, robot,
  mole, salamander, armadillo, chinchilla, golem,
  spider, crow, skunk, monster, ghost,
  alien, jellyfish, rover, guineapig, stardragon,
}

/** The name is always written next to the picture, so it needs no description. */
export const AnimalIcon = ({ id, size = 64 }: { id: AnimalId; size?: number }) => (
  <img src={portraits[id]} width={size} height={size} alt="" draggable={false} />
)

const views: Record<IslandId, string> = { meadow, beach, snow, forest, star, candy, jungle, desert, coral, sky, farm, blossom, savanna, dino, bush, lavender, toy, crystal, spooky, space }

/** A picture of the real island. Retake it if the scenery changes. */
export const IslandPicture = ({ id }: { id: IslandId }) => (
  <img src={views[id]} width={480} height={300} alt="" draggable={false} />
)
