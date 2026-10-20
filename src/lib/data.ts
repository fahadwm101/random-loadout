export type ItemType = 'weapon' | 'specialization' | 'gadget';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  icon?: string;
}

export interface ClassData {
  specializations: Item[];
  weapons: Item[];
  gadgets: Item[];
}

export interface GameDatabase {
  Light: ClassData;
  Medium: ClassData;
  Heavy: ClassData;
}

export type PlayerClass = 'Light' | 'Medium' | 'Heavy';

export const GAME_DATA: GameDatabase = {
  Light: {
    specializations: [
      { id: 'l_s_1', name: 'Cloaking Device', type: 'specialization', icon: '/images/specializations/cloaking_device.png' },
      { id: 'l_s_2', name: 'Evasive Dash', type: 'specialization', icon: '/images/specializations/evasive_dash.png' },
      { id: 'l_s_3', name: 'Grappling Hook', type: 'specialization', icon: '/images/specializations/grappling_hook.png' },
      { id: 'l_s_4', name: 'True Sight', type: 'specialization', icon: '/images/specializations/true_sight.png' },
    ],
    weapons: [
      { id: 'l_w_1', name: '93R', type: 'weapon', icon: '/images/weapons/93r.png' },
      { id: 'l_w_2', name: 'ARN-220', type: 'weapon', icon: '/images/weapons/arn_220.png' },
      { id: 'l_w_3', name: 'Dagger', type: 'weapon', icon: '/images/weapons/dagger.png' },
      { id: 'l_w_4', name: 'LH1', type: 'weapon', icon: '/images/weapons/lh1.png' },
      { id: 'l_w_5', name: 'M11', type: 'weapon', icon: '/images/weapons/m11.png' },
      { id: 'l_w_6', name: 'M26 Matter', type: 'weapon', icon: '/images/weapons/m26_matter.png' },
      { id: 'l_w_7', name: 'Recurve Bow', type: 'weapon', icon: '/images/weapons/recurve_bow.png' },
      { id: 'l_w_8', name: 'SH1900', type: 'weapon', icon: '/images/weapons/sh1900.png' },
      { id: 'l_w_9', name: 'SR-84', type: 'weapon', icon: '/images/weapons/sr_84.png' },
      { id: 'l_w_10', name: 'Sword', type: 'weapon', icon: '/images/weapons/sword.png' },
      { id: 'l_w_11', name: 'V9S', type: 'weapon', icon: '/images/weapons/v9s.png' },
      { id: 'l_w_12', name: 'XP-54', type: 'weapon', icon: '/images/weapons/xp_54.png' },
      { id: 'l_w_13', name: 'Throwing Knives', type: 'weapon', icon: '/images/weapons/throwing_knives.png' },
    ],
    gadgets: [
      { id: 'l_g_1', name: 'Breach Charge', type: 'gadget', icon: '/images/gadgets/breach_charge.png' },
      { id: 'l_g_5', name: 'Gateway', type: 'gadget', icon: '/images/gadgets/gateway.png' },
      { id: 'l_g_6', name: 'Glitch Grenade', type: 'gadget', icon: '/images/gadgets/glitch_grenade.png' },
      { id: 'l_g_8', name: 'Gravity Vortex', type: 'gadget', icon: '/images/gadgets/gravity_vortex.png' },
      { id: 'l_g_9', name: 'H+ Infuser', type: 'gadget', icon: '/images/gadgets/h_plus_infuser.png' },
      { id: 'l_g_17', name: 'Mimic Device', type: 'gadget', icon: '/images/gadgets/mimic_device.png' },
      { id: 'l_g_10', name: 'Nullifier', type: 'gadget', icon: '/images/gadgets/nullifier.png' },
      { id: 'l_g_13', name: 'Sonar Grenade', type: 'gadget', icon: '/images/gadgets/sonar_grenade.png' },
      { id: 'l_g_14', name: 'Thermal Bore', type: 'gadget', icon: '/images/gadgets/thermal_bore.png' },
      { id: 'l_g_18', name: 'Thermal Vision', type: 'gadget', icon: '/images/gadgets/thermal_vision.png' },
      { id: 'l_g_15', name: 'Tracking Dart', type: 'gadget', icon: '/images/gadgets/tracking_dart.png' },
      { id: 'l_g_19', name: 'Translocator', type: 'gadget', icon: '/images/gadgets/translocator.png' },
      { id: 'l_g_16', name: 'Vanishing Bomb', type: 'gadget', icon: '/images/gadgets/vanishing_bomb.png' },
      { id: 'l_g_2', name: 'Flashbang', type: 'gadget', icon: '/images/gadgets/flashbang.png' },
      { id: 'l_g_3', name: 'Frag Grenade', type: 'gadget', icon: '/images/gadgets/frag_grenade.png' },
      { id: 'l_g_4', name: 'Gas Grenade', type: 'gadget', icon: '/images/gadgets/gas_grenade.png' },
      { id: 'l_g_7', name: 'Goo Grenade', type: 'gadget', icon: '/images/gadgets/goo_grenade.png' },
      { id: 'l_g_11', name: 'Pyro Grenade', type: 'gadget', icon: '/images/gadgets/pyro_grenade.png' },
      { id: 'l_g_12', name: 'Smoke Grenade', type: 'gadget', icon: '/images/gadgets/smoke_grenade.png' },
    ]
  },
  Medium: {
    specializations: [
      { id: 'm_s_1', name: 'Dematerializer', type: 'specialization', icon: '/images/specializations/dematerializer.png' },
      { id: 'm_s_2', name: 'Guardian Turret', type: 'specialization', icon: '/images/specializations/guardian_turret.png' },
      { id: 'm_s_3', name: 'Healing Beam', type: 'specialization', icon: '/images/specializations/healing_beam.png' },
      { id: 'm_s_4', name: 'Shockwave', type: 'specialization', icon: '/images/specializations/shockwave.png' },
    ],
    weapons: [
      { id: 'm_w_1', name: 'AKM', type: 'weapon', icon: '/images/weapons/akm.png' },
      { id: 'm_w_2', name: 'CB-01 Repeater', type: 'weapon', icon: '/images/weapons/cb_01_repeater.png' },
      { id: 'm_w_3', name: 'Cerberus 12GA', type: 'weapon', icon: '/images/weapons/cerberus_12ga.png' },
      { id: 'm_w_4', name: 'CL-40', type: 'weapon', icon: '/images/weapons/cl_40.png' },
      { id: 'm_w_5', name: 'Dual Blades', type: 'weapon', icon: '/images/weapons/dual_blades.png' },
      { id: 'm_w_6', name: 'FAMAS', type: 'weapon', icon: '/images/weapons/famas.png' },
      { id: 'm_w_7', name: 'FCAR', type: 'weapon', icon: '/images/weapons/fcar.png' },
      { id: 'm_w_8', name: 'Model 1887', type: 'weapon', icon: '/images/weapons/model_1887.png' },
      { id: 'm_w_9', name: 'P90', type: 'weapon', icon: '/images/weapons/p90.png' },
      { id: 'm_w_10', name: 'Pike-556', type: 'weapon', icon: '/images/weapons/pike_556.png' },
      { id: 'm_w_11', name: 'R.357', type: 'weapon', icon: '/images/weapons/r_357.png' },
      { id: 'm_w_12', name: 'Riot Shield', type: 'weapon', icon: '/images/weapons/riot_shield.png' },
      { id: 'm_w_13', name: 'Chimera-XB', type: 'weapon', icon: '/images/weapons/chimera_xb.png' },
    ],
    gadgets: [
      { id: 'm_g_1', name: 'APS Turret', type: 'gadget', icon: '/images/gadgets/aps_turret.png' },
      { id: 'm_g_2', name: 'Breach Drill', type: 'gadget', icon: '/images/gadgets/breach_drill.png' },
      { id: 'm_g_3', name: 'Data Reshaper', type: 'gadget', icon: '/images/gadgets/data_reshaper.png' },
      { id: 'm_g_4', name: 'Defibrillator', type: 'gadget', icon: '/images/gadgets/defibrillator.png' },
      { id: 'm_g_9', name: 'Gas Mine', type: 'gadget', icon: '/images/gadgets/gas_mine.png' },
      { id: 'm_g_10', name: 'Glitch Trap', type: 'gadget', icon: '/images/gadgets/glitch_trap.png' },
      { id: 'm_g_17', name: 'Hover Pad', type: 'gadget', icon: '/images/gadgets/hover_pad.png' },
      { id: 'm_g_12', name: 'Jump Pad', type: 'gadget', icon: '/images/gadgets/jump_pad.png' },
      { id: 'm_g_15', name: 'Zipline', type: 'gadget', icon: '/images/gadgets/zipline.png' },
      { id: 'm_g_5', name: 'Explosive Mine', type: 'gadget', icon: '/images/gadgets/explosive_mine.png' },
      { id: 'm_g_13', name: 'Proximity Sensor', type: 'gadget', icon: '/images/gadgets/proximity_sensor.png' },
      { id: 'm_g_6', name: 'Flashbang', type: 'gadget', icon: '/images/gadgets/flashbang.png' },
      { id: 'm_g_7', name: 'Frag Grenade', type: 'gadget', icon: '/images/gadgets/frag_grenade.png' },
      { id: 'm_g_8', name: 'Gas Grenade', type: 'gadget', icon: '/images/gadgets/gas_grenade.png' },
      { id: 'm_g_11', name: 'Goo Grenade', type: 'gadget', icon: '/images/gadgets/goo_grenade.png' },
      { id: 'm_g_14', name: 'Pyro Grenade', type: 'gadget', icon: '/images/gadgets/pyro_grenade.png' },
      { id: 'm_g_16', name: 'Smoke Grenade', type: 'gadget', icon: '/images/gadgets/smoke_grenade.png' },
    ]
  },
  Heavy: {
    specializations: [
      { id: 'h_s_1', name: "Charge 'N' Slam", type: 'specialization', icon: '/images/specializations/charge_n_slam.png' },
      { id: 'h_s_2', name: 'Goo Gun', type: 'specialization', icon: '/images/specializations/goo_gun.png' },
      { id: 'h_s_3', name: 'Mesh Shield', type: 'specialization', icon: '/images/specializations/mesh_shield.png' },
      { id: 'h_s_4', name: 'Winch Claw', type: 'specialization', icon: '/images/specializations/winch_claw.png' },
    ],
    weapons: [
      { id: 'h_w_1', name: '.50 Akimbo', type: 'weapon', icon: '/images/weapons/50_akimbo.png' },
      { id: 'h_w_2', name: 'BFR Titan', type: 'weapon', icon: '/images/weapons/bfr_titan.png' },
      { id: 'h_w_3', name: 'Flamethrower', type: 'weapon', icon: '/images/weapons/flamethrower.png' },
      { id: 'h_w_4', name: 'KS-23', type: 'weapon', icon: '/images/weapons/ks_23.png' },
      { id: 'h_w_5', name: 'Lewis Gun', type: 'weapon', icon: '/images/weapons/lewis_gun.png' },
      { id: 'h_w_6', name: 'M134 Minigun', type: 'weapon', icon: '/images/weapons/m134_minigun.png' },
      { id: 'h_w_7', name: 'M60', type: 'weapon', icon: '/images/weapons/m60.png' },
      { id: 'h_w_8', name: 'MGL32', type: 'weapon', icon: '/images/weapons/mgl32.png' },
      { id: 'h_w_9', name: 'SA1216', type: 'weapon', icon: '/images/weapons/sa1216.png' },
      { id: 'h_w_10', name: 'SHAK-50', type: 'weapon', icon: '/images/weapons/shak_50.png' },
      { id: 'h_w_11', name: 'Sledgehammer', type: 'weapon', icon: '/images/weapons/sledgehammer.png' },
      { id: 'h_w_12', name: 'Spear', type: 'weapon', icon: '/images/weapons/spear.png' },
    ],
    gadgets: [
      { id: 'h_g_1', name: 'Anti-Gravity Cube', type: 'gadget', icon: '/images/gadgets/anti_gravity_cube.png' },
      { id: 'h_g_2', name: 'Barricade', type: 'gadget', icon: '/images/gadgets/barricade.png' },
      { id: 'h_g_3', name: 'C4', type: 'gadget', icon: '/images/gadgets/c4.png' },
      { id: 'h_g_4', name: 'Dome Shield', type: 'gadget', icon: '/images/gadgets/dome_shield.png' },
      { id: 'h_g_10', name: 'Healing Emitter', type: 'gadget', icon: '/images/gadgets/healing_emitter.png' },
      { id: 'h_g_16', name: 'Lockbolt', type: 'gadget', icon: '/images/gadgets/lockbolt.png' },
      { id: 'h_g_13', name: 'Pyro Mine', type: 'gadget', icon: '/images/gadgets/pyro_mine.png' },
      { id: 'h_g_14', name: 'RPG-7', type: 'gadget', icon: '/images/gadgets/rpg_7.png' },
      { id: 'h_g_5', name: 'Explosive Mine', type: 'gadget', icon: '/images/gadgets/explosive_mine.png' },
      { id: 'h_g_11', name: 'Proximity Sensor', type: 'gadget', icon: '/images/gadgets/proximity_sensor.png' },
      { id: 'h_g_6', name: 'Flashbang', type: 'gadget', icon: '/images/gadgets/flashbang.png' },
      { id: 'h_g_7', name: 'Frag Grenade', type: 'gadget', icon: '/images/gadgets/frag_grenade.png' },
      { id: 'h_g_8', name: 'Gas Grenade', type: 'gadget', icon: '/images/gadgets/gas_grenade.png' },
      { id: 'h_g_9', name: 'Goo Grenade', type: 'gadget', icon: '/images/gadgets/goo_grenade.png' },
      { id: 'h_g_12', name: 'Pyro Grenade', type: 'gadget', icon: '/images/gadgets/pyro_grenade.png' },
      { id: 'h_g_15', name: 'Smoke Grenade', type: 'gadget', icon: '/images/gadgets/smoke_grenade.png' },
    ]
  }
};
