import { palette } from './site-palette.js';
const shots = [
  { p:0, r:23.5, elev:.30, az:.32, tx:5.25, ty:4.55 },
  { p:.48, r:21.5, elev:.33, az:-.15, tx:5.4, ty:4.3 },
  { p:1, r:24.5, elev:.38, az:-.35, tx:5.7, ty:4.45 },
];
const shotsLtr = [
  { p:0, r:25, elev:.26, az:-.23, tx:-5.1, ty:4.55 },
  { p:.48, r:22, elev:.28, az:-.37, tx:-5.4, ty:4.36 },
  { p:1, r:24.5, elev:.34, az:.02, tx:-5.6, ty:4.5 },
];
const common = { id:'midad', shots, shotsLtr, introTo:.83, introSeconds:2.6, mobileRadius:1.2, mobileRadiusLtr:1.21, mobileLift:-1.12, fullWidthArt:true };
const light = { ...common, palette: palette({
  field:'#a6c8dc', band:'#d6ebf4', ground:'#91acbe', horizon:'#bbd2e4', mass:'#101b2d', rim:'#293e5c',
  accent:'#f3cf52', hot:'#ffe387', dim:'#d2efff', shadow:[.08,.18,.27],
}) };
const dark = { ...common, palette: palette({
  dark:true, field:'#101c2d', band:'#223b58', ground:'#162b43', horizon:'#253853', mass:'#090f1e', rim:'#365671',
  accent:'#ebc146', hot:'#ffdf81', dim:'#bedefa', shadow:[.01,.017,.035],
}) };
export const site = { light, dark, loadObject:() => import('./midadObject.js') };
