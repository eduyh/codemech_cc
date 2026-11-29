import {
  ArenaPresetId,
  CurriculumStepId,
  MechBlueprint,
  MechControlTier,
  MechSubroutineCell,
  PilotProfile,
} from '../types/mech';
import { CameraMode } from '../render3d/cameraFraming';
import {
  DEFAULT_PILOT_PROFILE,
  PILOT_BASIC,
  PRESET_ABH,
  PRESET_ABL,
  PRESET_ABC,
} from './presets';
import {
  buildBasicDirectFireCells,
  buildBasicS1FireCells,
  buildBasicS2LrmCells,
  buildBasicS3MoveCells,
} from './romTemplates';

export type CurriculumPartId = 'part1_basics' | 'part2_tactics';

export interface CurriculumPartMeta {
  id: CurriculumPartId;
  label: string;
  subtitle: string;
}

export interface CurriculumLessonMeta {
  lessonNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  part: CurriculumPartId;
  durationMin: 60;
  title: string;
  summary: string;
}

export interface CurriculumMissionSpec {
  id: CurriculumStepId;
  part: CurriculumPartId;
  lessonNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  stageCode: string;
  stepNumber: number;
  controlTier: MechControlTier;
  title: string;
  subtitle: string;
  csConcept: string;
  goal: string;
  hint: string;
  modelSolutionSummary: string;
  arenaPreset: ArenaPresetId;
  seed: number;
  maxSeconds: number;
  recommendedCamera: CameraMode;
  buildBrokenStarter: () => { mech: MechBlueprint; pilot: PilotProfile };
  buildModelSolution: () => { mech: MechBlueprint; pilot: PilotProfile };
}

export const CURRICULUM_PARTS: readonly CurriculumPartMeta[] = [
  {
    id: 'part1_basics',
    label: '第1部：プログラミング基礎（60分×4コマ）',
    subtitle: '順番に並べる・条件で分ける・くり返す・関数にまとめる基本を、風船と陣とりマスで楽しく学びます',
  },
  {
    id: 'part2_tactics',
    label: '第2部：CodeMech戦術システム（60分×4コマ）',
    subtitle: '装甲や狙点の選び方・腰ひねり防御・武器の相性・電子戦・180t小隊編成まで実践で身につけます',
  },
];

export const CURRICULUM_LESSONS: readonly CurriculumLessonMeta[] = [
  {
    lessonNumber: 1,
    part: 'part1_basics',
    durationMin: 60,
    title: '第1コマ：順番に動かす基本（順次処理）',
    summary: '4×4 のマスに「進む → 狙う → 撃つ」の順番で命令を並べ、矢印でつなぐ基本を学びます',
  },
  {
    lessonNumber: 2,
    part: 'part1_basics',
    durationMin: 60,
    title: '第2コマ：状況を見て動きを変える（条件分岐）',
    summary: '敵までの距離・前の障害物・視界に敵がいるかに合わせて、行動を切り替える仕組みを作ります',
  },
  {
    lessonNumber: 3,
    part: 'part1_basics',
    durationMin: 60,
    title: '第3コマ：くり返しと状態のコントロール（ループ制御）',
    summary: 'ムダな待ちをなくす連射ループ、熱が50%を超えたら25%未満まで冷やす冷却ループ、停止しての占領を学びます',
  },
  {
    lessonNumber: 4,
    part: 'part1_basics',
    durationMin: 60,
    title: '第4コマ：判断と動きを分ける（階層AIと引数 ARG）',
    summary: 'パイロット 6×6 からサブルーチン（4×4）を呼び分け、引数 ARG で1つの動きを使い回す方法を学びます',
  },
  {
    lessonNumber: 5,
    part: 'part2_tactics',
    durationMin: 60,
    title: '第5コマ：狙う場所と守り方（部位装甲・腰ひねり・狙点）',
    summary: '薄い背面への回り込み、脚を狙って足止め、傷ついた側を隠す腰ひねり盾受けと腕破壊を実践します',
  },
  {
    lessonNumber: 6,
    part: 'part2_tactics',
    durationMin: 60,
    title: '第6コマ：武器の特性・機体調整・適正距離',
    summary: '外装を削ってからのクリティカル追撃、装備や装甲の見直し、敵の射程外を保つ引き撃ちを学びます',
  },
  {
    lessonNumber: 7,
    part: 'part2_tactics',
    durationMin: 60,
    title: '第7コマ：遠距離ミサイルと電子戦（曲射・迎撃・探知）',
    summary: '味方と連携した遮蔽越しのミサイル曲射、迎撃装備＋回避行動、妨害電波への対抗策を学びます',
  },
  {
    lessonNumber: 8,
    part: 'part2_tactics',
    durationMin: 60,
    title: '第8コマ：どの機体でも戦えるAIと 180t 小隊戦（総仕上げ）',
    summary: '軽量機・重量機を乗りこなす汎用パイロットAIと、合計180t以内の3機小隊戦に挑戦します',
  },
];

function cloneWithS1(
  base: MechBlueprint,
  name: string,
  tier: MechControlTier,
  cells: MechSubroutineCell[]
): MechBlueprint {
  const mech = structuredClone(base);
  mech.name = name;
  mech.controlTier = tier;
  if (mech.romSlots) delete mech.romSlots.S1;
  mech.subroutines = mech.subroutines.map((s) =>
    s.slotId === 'S1'
      ? {
          slotId: 'S1',
          name: `${name} (S1)`,
          gridSize: 4,
          cells,
        }
      : s
  );
  return mech;
}

function makeUnusedPilot(id = 'pilot_direct_unused'): PilotProfile {
  return structuredClone(DEFAULT_PILOT_PROFILE);
  void id;
}

export const CURRICULUM_MISSIONS: readonly CurriculumMissionSpec[] = [
  /* ======================================================================== */
  /* PART 1: プログラミング基礎 (1-1 .. 4-3)                                   */
  /* ======================================================================== */
  {
    id: 'p1_1_capture_walk',
    part: 'part1_basics',
    lessonNumber: 1,
    stageCode: '1-1',
    stepNumber: 1,
    controlTier: 'direct_4x4',
    title: '1-1: 前進して「陣とりマス」に入ろう',
    subtitle: '最初のプログラムです。START から矢印をつないで、光る目的地まで動かしてみましょう',
    csConcept: '順番どおりに命令を並べる（順次処理）',
    goal: 'サブルーチン S1 (4×4) に「脚:接近」を入れて北側の「陣とりA」まで進み、2.0秒間とどまって占領 100% にしましょう',
    hint: 'いまは「脚:停止」が入っているため、ロボがその場から動けません。1行2列目のマスを選んで「脚:接近」に変更し、START から右向き矢印（→）がつながっていることを確認してから「課題実行」を押してみてください。「脚:接近」は、次の移動命令が出るまで自動で目標へ向かい続けます。',
    modelSolutionSummary: '1行1列目 START(→) → 1行2列目「脚:接近」(↓) とつなぐと、北にある「陣とりA」まで自動で歩いて占領 100% になります。',
    arenaPreset: 'urban_pillars',
    seed: 10101,
    maxSeconds: 60,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => ({
      mech: cloneWithS1(PRESET_ABC, '訓練1号機 (1-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'S' },
      ]),
      pilot: makeUnusedPilot(),
    }),
    buildModelSolution: () => ({
      mech: cloneWithS1(PRESET_ABC, '訓練1号機 模範 (1-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'S' },
      ]),
      pilot: makeUnusedPilot(),
    }),
  },
  {
    id: 'p1_2_balloon_pop',
    part: 'part1_basics',
    lessonNumber: 1,
    stageCode: '1-2',
    stepNumber: 2,
    controlTier: 'direct_4x4',
    title: '1-2: 風船割り入門（進む → 狙う → 撃つ）',
    subtitle: '「近づいて・腰を的へ向け・武器を撃つ」の 3 つの動きを順番に並べてみましょう',
    csConcept: '複数の動きを順番につなぐ（移動・照準・射撃）',
    goal: 'サブルーチン S1 (4×4) に「移動」「腰:追尾」「射撃（撃:G1）」を並べて、目の前の標的バルーンを撃破しましょう',
    hint: 'いまは「脚:停止」と「WAIT（待機）」だけなので攻撃できません。1行目を使って、1行1列目「START(→)」→ 1行2列目「脚:接近(→)」→ 1行3列目「腰:追尾(→)」→ 1行4列目「撃:G1(↓)」のように左から右へ一列につないで実行してみてください。',
    modelSolutionSummary: '「脚:接近」「腰:追尾」「撃:G1」の 3 つを順番につなぐことで、バルーンへ近づきながら狙いを定めてレーザーで撃破できます。',
    arenaPreset: 'urban_pillars',
    seed: 10102,
    maxSeconds: 80,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => ({
      mech: cloneWithS1(PRESET_ABC, '訓練2号機 (1-2)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'wait', dir: 'S', durationSec: 0.6 },
      ]),
      pilot: makeUnusedPilot(),
    }),
    buildModelSolution: () => ({
      mech: cloneWithS1(PRESET_ABC, '訓練2号機 模範 (1-2)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
      ]),
      pilot: makeUnusedPilot(),
    }),
  },
  {
    id: 'p1_3_debug_order',
    part: 'part1_basics',
    lessonNumber: 1,
    stageCode: '1-3',
    stepNumber: 3,
    controlTier: 'direct_4x4',
    title: '1-3: 動かないロボを修理しよう（3連バルーン）',
    subtitle: '命令の選び方が間違っていて、あさっての方向を撃っている機体を直しましょう',
    csConcept: 'デバッグ（おかしい原因を見つけて直す）',
    goal: '壊れている S1 (4×4) のプログラムを正しく直し、3つのバルーンを時間内にすべて撃破しましょう',
    hint: 'いまのプログラムは「腰:左ひね」で左へ体をひねったあと、「脚:停止」でその場に止まって撃っているため、正面のバルーンに当たりません。1行2列目を「脚:接近」、1行3列目を「腰:追尾」に直して、バルーンの方を向きながら進んで撃てるようにしましょう。',
    modelSolutionSummary: '「腰:左ひね」を「腰:追尾」に、「脚:停止」を「脚:接近」へ直すことで、3つのバルーンを順番に狙って撃破できます。',
    arenaPreset: 'urban_pillars',
    seed: 10103,
    maxSeconds: 45,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const m = cloneWithS1(PRESET_ABC, 'バグ修理機 (1-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'torso_twist_l', dir: 'E' },
        { row: 0, col: 2, op: 'move_stop', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.5 },
      ]);
      m.parts.rightShoulderWeapon = 'medium_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
    buildModelSolution: () => {
      const m = cloneWithS1(PRESET_ABC, '修理完了機 模範 (1-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.4 },
      ]);
      m.parts.rightShoulderWeapon = 'medium_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
  },
  {
    id: 'p1_4_range_branch',
    part: 'part1_basics',
    lessonNumber: 2,
    stageCode: '2-1',
    stepNumber: 4,
    controlTier: 'direct_4x4',
    title: '2-1: 敵までの距離で武器を使い分けよう（条件分岐）',
    subtitle: '近い敵にはレーザー (G1)、遠い敵にはミサイル (G2) を距離に応じて自動で切り替えます',
    csConcept: '条件分岐（もし〜なら／そうでなければ）としきい値',
    goal: 'S1 (4×4) に「距離<? (150m)」などの条件分岐を入れ、近距離バルーン (90m) と遠距離バルーン (350m) を両方撃破しましょう',
    hint: 'G2 の「遠距離ミサイル10」は 120m 未満の近すぎる敵には発射できないため、手前のバルーンを倒せず止まってしまいます。1行3列目に「距離<?（パラメータ 150）」を置き、YES（↓）なら「撃:G1（小口径レーザー）」、NO（→）なら「撃:G2（遠距離ミサイル10）」へつなぎましょう。どちらも最後は「WIRE（配線）」で 1行2列目「腰:追尾」側へ戻すと、手前を倒したあと奥のバルーンも撃てます。',
    modelSolutionSummary: '「距離<? 150m」で手前のバルーンを G1 小口径レーザー、奥のバルーンを G2 遠距離ミサイル10 で撃ち分け、配線でループして両方撃破します。',
    arenaPreset: 'urban_pillars',
    seed: 10201,
    maxSeconds: 50,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const m = cloneWithS1(PRESET_ABC, '武器分岐訓練機 (2-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        // Bug: always fires G2 (LRM has minRange 120m!) so the 90m near balloon blocks everything
        { row: 0, col: 3, op: 'fire_group_2', dir: 'S', durationSec: 0.5 },
      ]);
      m.parts.rightArmWeapon = 'small_laser';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'lrm10';
      m.weaponGroups = {
        G1: ['rightArm'],
        G2: ['leftShoulder'],
        G3: ['rightArm'],
        G4: ['rightArm', 'leftShoulder'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
    buildModelSolution: () => {
      const m = cloneWithS1(PRESET_ABC, '武器分岐 模範 (2-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'torso_track', dir: 'E' },
        { row: 0, col: 2, op: 'if_enemy_dist_lt', dir: 'S', elseDir: 'E', param: 150 },
        { row: 0, col: 3, op: 'fire_group_2', dir: 'S', durationSec: 0.45 },
        { row: 1, col: 2, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
        { row: 1, col: 3, op: 'wire', dir: 'S' },
        { row: 2, col: 3, op: 'wire', dir: 'W' },
        { row: 2, col: 2, op: 'wire', dir: 'W' },
        { row: 2, col: 1, op: 'wire', dir: 'N' },
        { row: 1, col: 1, op: 'move_stop', dir: 'N' },
      ]);
      m.parts.rightArmWeapon = 'small_laser';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'lrm10';
      m.weaponGroups = {
        G1: ['rightArm'],
        G2: ['leftShoulder'],
        G3: ['rightArm'],
        G4: ['rightArm', 'leftShoulder'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
  },
  {
    id: 'p1_5_jump_wall',
    part: 'part1_basics',
    lessonNumber: 2,
    stageCode: '2-2',
    stepNumber: 5,
    controlTier: 'direct_4x4',
    title: '2-2: 壁を跳び越えて屋上の陣とりマスへ乗ろう',
    subtitle: '「前方障害?」で目の前の壁を見つけ、ジャンプで高さ 15m のビル屋上へ登ります',
    csConcept: 'センサーによる条件分岐と立体移動',
    goal: 'S1 (4×4) に「前方障害?」と「脚:跳躍」を組み込み、ビルの屋上にある「屋上マス」を確保しましょう',
    hint: 'いまのプログラムは進むだけで、ビルの壁にぶつかって止まってしまいます。1行2列目「脚:接近(→)」の次、1行3列目に「前方障害?」を置き、YES（↓）の先に 2行3列目「脚:跳躍（前方ジャンプ）」を配置しましょう。そこから左の「WIRE（配線）」で 1行2列目へ戻るループにすれば、壁が近づいたときだけ自動でジャンプして屋上へ乗れます。',
    modelSolutionSummary: '「脚:接近」でビルに近づき、壁を検知すると「前方障害?」が YES になって「脚:跳躍」が発動し、屋上へ着地して占領します。',
    arenaPreset: 'urban_pillars',
    seed: 10202,
    maxSeconds: 60,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const m = cloneWithS1(PRESET_ABL, '壁前足止め機 (2-2)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'S' },
      ]);
      m.boosterEnabled = true;
      return { mech: m, pilot: makeUnusedPilot() };
    },
    buildModelSolution: () => {
      const m = cloneWithS1(PRESET_ABL, '屋上跳躍 模範 (2-2)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'E' },
        { row: 0, col: 2, op: 'if_obstacle_ahead', dir: 'S', elseDir: 'W' },
        { row: 1, col: 2, op: 'move_jump', dir: 'W', jumpDir: 'forward', durationSec: 0.75 },
        { row: 1, col: 1, op: 'wire', dir: 'N' },
      ]);
      m.boosterEnabled = true;
      return { mech: m, pilot: makeUnusedPilot() };
    },
  },
  {
    id: 'p1_6_moving_balloons',
    part: 'part1_basics',
    lessonNumber: 2,
    stageCode: '2-3',
    stepNumber: 6,
    controlTier: 'direct_4x4',
    title: '2-3: 動き回る 2 つの風船を追いかけて撃破しよう',
    subtitle: '敵が視界にいるとき・見失ったときの動きを分けて、移動する標的をとらえ続けます',
    csConcept: '視界センサーによる分岐（見えているか／見失ったか）',
    goal: 'S1 (4×4) に「視界敵?」を使った分岐を組み込み、左右に動く 2 つのバルーンを両方撃破しましょう',
    hint: 'いまは「脚:停止」で動かず正面を向いたままなので、左右へ逃げるバルーンが視界から外れて当たりません。「視界敵?」を入れ、YES なら「脚:接近 → 腰:追尾 → 撃:G1」で追いながら撃ち、NO（見失ったとき）でも「脚:接近 → 腰:追尾」へつないで旋回させ、再び視界へ入れましょう。',
    modelSolutionSummary: '敵が見えない間も「脚:接近」で向き直って探し、視界にとらえたら「腰:追尾」と「撃:G1」で撃つ分岐ループにより 2 機とも撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 10203,
    maxSeconds: 110,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => ({
      mech: cloneWithS1(PRESET_ABC, '固定砲台バグ機 (2-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'torso_center', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.5 },
      ]),
      pilot: makeUnusedPilot(),
    }),
    buildModelSolution: () => ({
      mech: cloneWithS1(PRESET_ABC, '移動追尾 模範 (2-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
        { row: 0, col: 2, op: 'move_approach', dir: 'E' },
        { row: 0, col: 3, op: 'torso_track', dir: 'S' },
        { row: 1, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.35 },
        { row: 2, col: 3, op: 'wire', dir: 'W' },
        { row: 2, col: 2, op: 'wire', dir: 'W' },
        { row: 2, col: 1, op: 'wire', dir: 'N' },
        { row: 1, col: 1, op: 'move_approach', dir: 'E' },
        { row: 1, col: 2, op: 'torso_track', dir: 'S' },
      ]),
      pilot: makeUnusedPilot(),
    }),
  },
  {
    id: 'p1_7_rapid_loop',
    part: 'part1_basics',
    lessonNumber: 3,
    stageCode: '3-1',
    stepNumber: 7,
    controlTier: 'direct_4x4',
    title: '3-1: ムダな待ち時間をなくして素早く連射しよう',
    subtitle: '長い WAIT（待機）を消して、「G1可?（撃てるようになったか）」ですぐ撃つループに直します',
    csConcept: '状態チェックによるくり返し処理（待機ループの最適化）',
    goal: 'WAIT（待機）を使わずに「G1可?」の判定ループを組み、制限時間 20秒以内に高耐久バルーンを撃破しましょう',
    hint: 'いまのプログラムは 1発撃つたびに合計 4.8秒もの長い「WAIT（待機）」が入っているため、時間切れになってしまいます。WAIT を消して、代わりに「G1可?」を置きましょう。YES（↓）なら「撃:G1」、NO（←）なら「腰:追尾」へ戻すループにすると、クールダウンが終わった瞬間にムダなく連射できます。',
    modelSolutionSummary: 'その場に止まったまま（「脚:停止」）長い WAIT を外し、「G1可?」で発射可能になった瞬間をすぐ検知して中口径レーザーを最速連射することで 20秒以内に撃破します。',
    arenaPreset: 'urban_pillars',
    seed: 10301,
    maxSeconds: 20,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const m = cloneWithS1(PRESET_ABC, '遅すぎ待機機 (3-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.4 },
        { row: 1, col: 3, op: 'wait', dir: 'S', durationSec: 2.8 },
        { row: 2, col: 3, op: 'wait', dir: 'W', durationSec: 2.0 },
        { row: 2, col: 2, op: 'wire', dir: 'W' },
        { row: 2, col: 1, op: 'wire', dir: 'N' },
        { row: 1, col: 1, op: 'wire', dir: 'N' },
      ]);
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
    buildModelSolution: () => {
      const m = cloneWithS1(PRESET_ABC, '高速連射ループ 模範 (3-1)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'if_group_1_ready', dir: 'S', elseDir: 'W' },
        { row: 1, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.35 },
        { row: 2, col: 3, op: 'wire', dir: 'W' },
        { row: 2, col: 2, op: 'wire', dir: 'W' },
        { row: 2, col: 1, op: 'wire', dir: 'N' },
        { row: 1, col: 1, op: 'wire', dir: 'N' },
      ]);
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
  },
  {
    id: 'p1_8_heat_hysteresis',
    part: 'part1_basics',
    lessonNumber: 3,
    stageCode: '3-2',
    stepNumber: 8,
    controlTier: 'direct_4x4',
    title: '3-2: オーバーヒートを防ぐ冷却ループを作ろう',
    subtitle: '熱が 50% を超えたら冷却に入り、25% 未満までしっかり冷やしてから攻撃に戻るようにします',
    csConcept: '2段階しきい値による状態制御（ヒステリシス制御）',
    goal: 'S1 (4×4) に「熱>?」「熱<?」「緊急冷却」を組み合わせ、オーバーヒート停止や過熱ダメージを一度も起こさず 3つのバルーンを撃破しましょう',
    hint: 'いまのプログラムには「OVER ON」（過熱安全装置の強制解除）が入っており、熱を無視して撃ち続けるため自爆してしまいます。まず「OVER ON」を外し、1行2列目に「熱>?（パラメータ 50 付近）」を置きましょう。NO（→）なら「脚:停止 → 腰:追尾 → 撃:G1」で攻撃し、YES（↓）なら「緊急冷却 → 熱<?（パラメータ 25）」へつないで、25% 未満になるまで（NO の間は上矢印で）「緊急冷却」をくり返すループを組めば安全に撃破できます。',
    modelSolutionSummary: '「OVER ON」を外して熱が 50% 付近を超えたら冷却モードへ入り、熱が 25% 未満に下がるまで「緊急冷却」をくり返すことで、過熱事故ゼロのまま 3つの標的を撃破します。',
    arenaPreset: 'twin_mesas',
    seed: 10302,
    maxSeconds: 65,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const m = cloneWithS1(PRESET_ABC, 'ABC (高発熱仕様)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'override_on', dir: 'E' },
        { row: 0, col: 2, op: 'move_stop', dir: 'E' },
        { row: 0, col: 3, op: 'torso_track', dir: 'S' },
        { row: 1, col: 3, op: 'fire_group_1', dir: 'N', durationSec: 0.55 },
      ]);
      m.extraHeatSinks = 0;
      m.weaponMountCounts = undefined;
      m.parts.rightArmWeapon = 'large_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm', 'rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightArm'],
        G4: ['rightArm', 'leftArm', 'rightShoulder'],
      };
      m.armor = {
        ...m.armor,
        torsoFront: 200,
        rightShoulderFront: 105,
        leftShoulderFront: 105,
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
    buildModelSolution: () => {
      const m = cloneWithS1(PRESET_ABC, 'ABC 高発熱冷却 模範 (3-2)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'if_heat_above', dir: 'S', elseDir: 'E', param: 48 },
        { row: 0, col: 2, op: 'move_stop', dir: 'E' },
        { row: 0, col: 3, op: 'torso_track', dir: 'S' },
        { row: 1, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
        { row: 2, col: 3, op: 'wire', dir: 'S' },
        { row: 3, col: 3, op: 'wire', dir: 'W' },
        { row: 3, col: 2, op: 'wire', dir: 'W' },
        { row: 3, col: 1, op: 'wire', dir: 'W' },
        { row: 3, col: 0, op: 'wire', dir: 'N' },
        // Hysteresis cooling loop: cool until heat < 25%
        { row: 1, col: 1, op: 'emergency_cool', dir: 'S', durationSec: 0.45 },
        { row: 2, col: 1, op: 'if_heat_below', dir: 'W', elseDir: 'N', param: 25 },
        { row: 2, col: 0, op: 'wire', dir: 'N' },
        { row: 1, col: 0, op: 'wire', dir: 'N' },
      ]);
      m.extraHeatSinks = 0;
      m.weaponMountCounts = undefined;
      m.parts.rightArmWeapon = 'large_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm', 'rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightArm'],
        G4: ['rightArm', 'leftArm', 'rightShoulder'],
      };
      m.armor = {
        ...m.armor,
        torsoFront: 200,
        rightShoulderFront: 105,
        leftShoulderFront: 105,
      };
      return { mech: m, pilot: makeUnusedPilot() };
    },
  },
  {
    id: 'p1_9_zone_and_pop',
    part: 'part1_basics',
    lessonNumber: 3,
    stageCode: '3-3',
    stepNumber: 9,
    controlTier: 'direct_4x4',
    title: '3-3: 陣とりマスで立ち止まってから狙撃しよう',
    subtitle: '近づきすぎて陣地を素通りしないよう、距離条件で「前進」から「停止して射撃」へ切り替えます',
    csConcept: '状況に応じたモード切り替え（接近フェーズ → 陣地維持）',
    goal: 'S1 (4×4) に「距離<? (240m)」と「脚:停止」を入れ、手前の「狙撃陣地A」を 100% 確保しながら前方のバルーンを撃破しましょう',
    hint: 'いまは「脚:接近」のまま走り続けるため、途中にある「狙撃陣地A」を素通りして時間切れになります。1行2列目に「距離<?（パラメータ 240）」を置き、NO（→・まだ遠い）なら「脚:接近 → 腰:追尾 → 撃:G1」、YES（↓・陣地に入った）なら「脚:停止 → 腰:追尾 → 撃:G1」へ切り替えて、陣地の中から狙撃しましょう。',
    modelSolutionSummary: 'バルーンまでの距離が 240m 未満（陣地内）に入ったときに「脚:停止」へ切り替えることで、素通りせずに陣地占領 100% と撃破を同時に達成します。',
    arenaPreset: 'urban_pillars',
    seed: 10303,
    maxSeconds: 20,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => ({
      mech: cloneWithS1(PRESET_ABC, '素通り暴走機 (3-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_approach', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
      ]),
      pilot: makeUnusedPilot(),
    }),
    buildModelSolution: () => ({
      mech: cloneWithS1(PRESET_ABC, '陣地狙撃 模範 (3-3)', 'direct_4x4', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'if_enemy_dist_lt', dir: 'S', elseDir: 'E', param: 240 },
        { row: 0, col: 2, op: 'move_approach', dir: 'E' },
        { row: 0, col: 3, op: 'torso_track', dir: 'S' },
        { row: 1, col: 1, op: 'move_stop', dir: 'E' },
        { row: 1, col: 2, op: 'torso_track', dir: 'E' },
        { row: 1, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
        { row: 2, col: 3, op: 'wire', dir: 'W' },
        { row: 2, col: 2, op: 'wire', dir: 'W' },
        { row: 2, col: 1, op: 'wire', dir: 'W' },
        { row: 2, col: 0, op: 'wire', dir: 'N' },
        { row: 1, col: 0, op: 'wire', dir: 'N' },
      ]),
      pilot: makeUnusedPilot(),
    }),
  },
  {
    id: 'p1_10_pilot_6x6',
    part: 'part1_basics',
    lessonNumber: 4,
    stageCode: '4-1',
    stepNumber: 10,
    controlTier: 'pilot_full',
    title: '4-1: パイロット 6×6 デビュー（判断と行動を分けよう）',
    subtitle: 'ここからは上位の「パイロット 6×6」も使います。壊れた呼び出し配線を直して S1 と S3 を使い分けましょう',
    csConcept: '階層化（メイン判断 6×6 からサブルーチン 4×4 を呼び出す）',
    goal: 'パイロット 6×6 で 2 つ以上のサブルーチン（CALL S1 と CALL S3）を呼び分け、訓練機との対戦に勝利しましょう',
    hint: 'この課題では、状況判断をする「パイロット 6×6」の配線が壊れています。「視界敵?」が YES（右）なのに移動だけの「CALL S3」を呼んでおり、NO（下）の先が空のまま止まっています。YES の先（2行2列目）を攻撃用の「CALL S1」に直し、NO の先（3行1列目）に移動・索敵用の「CALL S3」を置いてつなげてみましょう。',
    modelSolutionSummary: 'パイロット 6×6 で「敵が見えていれば CALL S1 で攻撃、見えなければ CALL S3 で探して近づく」ように呼び分けることで安定して勝利できます。',
    arenaPreset: 'plains_ridge',
    seed: 10401,
    maxSeconds: 150,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p1_10_pilot',
        name: '4-1 バグ入りパイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 1, col: 1, op: 'call_s3', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech, pilot };
    },
    buildModelSolution: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      return { mech, pilot: structuredClone(PILOT_BASIC) };
    },
  },
  {
    id: 'p1_11_subroutine_arg',
    part: 'part1_basics',
    lessonNumber: 4,
    stageCode: '4-2',
    stepNumber: 11,
    controlTier: 'pilot_full',
    title: '4-2: 引数 (ARG) で 1 つのサブルーチンを使い回そう',
    subtitle: '同じ移動サブルーチン (S3) に、パイロット 6×6 から状況に応じた目標距離 ARG を渡します',
    csConcept: '関数の引数（同じ部品に違う数字を渡して再利用する）',
    goal: '機体 S3 (4×4) 内で「ARG使用」を ON にし、パイロット 6×6 から 2 通りの異なる目標距離を渡して 2 つのバルーンを撃破しましょう',
    hint: 'いまは機体 S3 に「脚:停止」が入っているだけで近づけません。まずタブを「サブルーチン S3」へ切り替えて、距離判定「距離<?」マス（パラメータに「ARG使用」を ON）を置き、YES（近すぎる）なら「脚:後退」、NO（まだ遠い）なら「脚:接近」となるように組みましょう。次にパイロット 6×6 側で、例えば「熱>? 50% → CALL S3 (ARG=260) ＋ CALL S1」「通常 → CALL S3 (ARG=130) ＋ CALL S1」のように2種類の目標距離を渡してみてください（熱が 78% を超えたら CALL S4 で冷却も忘れずに）。',
    modelSolutionSummary: '機体 S3 の「距離<?」で「ARG使用」を ON にしておくと、パイロット 6×6 から渡す ARG（260m／130m）だけで距離を切り替えながら 2 つのバルーンを撃破できます。',
    arenaPreset: 'plains_ridge',
    seed: 10402,
    maxSeconds: 70,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      if (mech.romSlots) delete mech.romSlots.S3;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S3'
          ? {
              slotId: 'S3',
              name: '固定距離ROM (ARG未使用)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                // Bug: stops instead of using ARG to close/maintain range!
                { row: 0, col: 1, op: 'move_stop', dir: 'S', param: 450, useArg: false },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p1_11_pilot',
        name: '4-2 ARG未設定パイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s3', dir: 'S', target: 'nearest', durationSec: 0.5 },
          ],
        },
      };
      return { mech, pilot };
    },
    buildModelSolution: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      if (mech.romSlots) delete mech.romSlots.S3;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S3'
          ? {
              slotId: 'S3',
              name: '汎用距離制御 (ARG)',
              gridSize: 4,
              cells: buildBasicS3MoveCells(200),
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p1_11_pilot',
        name: '4-2 ARG引渡し 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 78 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 50 },
            { row: 2, col: 1, op: 'call_s3', dir: 'E', target: 'nearest', param: 260, durationSec: 0.3 },
            { row: 2, col: 2, op: 'call_s1', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 3, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 3, col: 1, op: 'call_s3', dir: 'E', target: 'nearest', param: 130, durationSec: 0.3 },
            { row: 3, col: 2, op: 'call_s1', dir: 'E', target: 'nearest', durationSec: 0.55 },
            { row: 4, col: 0, op: 'call_s3', dir: 'E', target: 'nearest', param: 150, durationSec: 0.5 },
          ],
        },
      };
      return { mech, pilot };
    },
  },
  {
    id: 'p1_12_part1_exam',
    part: 'part1_basics',
    lessonNumber: 4,
    stageCode: '4-3',
    stepNumber: 12,
    controlTier: 'pilot_full',
    title: '4-3: 第1部 卒業試験（1対1 模擬戦）',
    subtitle: '第1部で学んだ「順番・分岐・ループ・サブルーチン呼び分け」の総まとめです',
    csConcept: '第1部 総合課題（パイロット 6×6 ＋ サブルーチン 4×4 の連携）',
    goal: 'パイロット 6×6 で 2 つ以上のサブルーチンを呼び分け、S1 の攻撃処理も完成させて 1対1 模擬戦に勝利しましょう',
    hint: 'いまは攻撃役の「サブルーチン S1」が WAIT（待機）だけで、パイロット 6×6 も「CALL S1」を呼ぶだけになっています。①まず機体 S1 に「腰:追尾 → G1可? → 撃:G1」（必要なら G2 も）を入れて攻撃できるようにし、②次にパイロット 6×6 で「熱>? 80% なら CALL S4 で冷却」「視界敵? が YES なら CALL S3 で近づきつつ CALL S1 で攻撃」「NO なら CALL S3 で探す」という流れを作ってみましょう。',
    modelSolutionSummary: 'パイロット 6×6 で熱監視（CALL S4）・索敵移動（CALL S3）・攻撃（CALL S1）を組み合わせ、機体 S1 に射撃ループを組むことで軽量訓練機を安定して撃破できます。',
    arenaPreset: 'plains_ridge',
    seed: 10403,
    maxSeconds: 180,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      if (mech.romSlots) delete mech.romSlots.S1;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '未実装 S1',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'wait', dir: 'S', durationSec: 1.0 },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p1_12_pilot',
        name: '4-3 卒業試験スタート',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech, pilot };
    },
    buildModelSolution: () => {
      const mech = structuredClone(PRESET_ABC);
      mech.controlTier = 'pilot_full';
      if (mech.romSlots) delete mech.romSlots.S1;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '基本攻撃 (4×4)',
              gridSize: 4,
              cells: buildBasicS1FireCells(),
            }
          : s
      );
      return { mech, pilot: structuredClone(PILOT_BASIC) };
    },
  },

  /* ======================================================================== */
  /* PART 2: CodeMech 戦術＆ゲームシステム (5-1 .. 8-3)                        */
  /* ======================================================================== */
  {
    id: 'p2_1_flank_rear',
    part: 'part2_tactics',
    lessonNumber: 5,
    stageCode: '5-1',
    stepNumber: 13,
    controlTier: 'pilot_full',
    title: '5-1: 固い固定砲台の背後へ回り込もう',
    subtitle: '正面装甲 420 の動かない砲台に対し、「脚:周回」で薄い背面（装甲 10）へ回り込んで撃破します',
    csConcept: '前後の装甲差を突く側面・背面回り込み',
    goal: 'サブルーチン内に「脚:周回」を組み込み、正面が非常に硬い固定砲台の背後に回って時間内に撃破しましょう',
    hint: '相手の固定砲台は正面装甲が 420 もあり、正面から撃ち合っても歯が立ちません。しかし背面装甲は 10 しかなく、砲台はその場から向きを変えません。いまは「脚:接近」で正面へ突っ込んでしまっているため、S1 と S3 の移動命令を「脚:周回（目標距離 50m・右または左回り）」に変えて相手の後ろ側へ回り込み、「腰:追尾」＋「撃:G1」で薄い背中を狙いましょう。',
    modelSolutionSummary: '機敏な軽量機（LLB）で S1・S3 に「脚:周回（距離 50m）」と「腰:追尾」＋射撃を組むことで、動かない固定砲台の背面装甲（10）へ素早く回り込んで撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 20501,
    maxSeconds: 55,
    recommendedCamera: 'follow',
    buildBrokenStarter: () => {
      const mech = cloneWithS1(PRESET_ABL, '正面突撃機 (5-1)', 'pilot_full', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_stop', dir: 'E' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
      ]);
      mech.boosterEnabled = false;
      mech.extraHeatSinks = 2;
      mech.parts.rightArmWeapon = 'medium_laser';
      mech.parts.leftArmWeapon = 'medium_laser';
      mech.parts.rightShoulderWeapon = 'shd_none';
      mech.parts.leftShoulderWeapon = 'shd_none';
      mech.weaponGroups = { G1: ['rightArm', 'leftArm'], G2: ['rightArm'], G3: ['leftArm'], G4: ['rightArm', 'leftArm'] };
      if (mech.romSlots) delete mech.romSlots.S3;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S3'
          ? {
              slotId: 'S3',
              name: '正面突撃 (バグ)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_approach', dir: 'S' },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_1_pilot',
        name: '5-1 正面特攻パイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s3', dir: 'E', target: 'main', durationSec: 0.35 },
            { row: 1, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
          ],
        },
      };
      return { mech, pilot };
    },
    buildModelSolution: () => {
      const mech = cloneWithS1(PRESET_ABL, '背面強襲 模範 (5-1)', 'pilot_full', [
        { row: 0, col: 0, op: 'start', dir: 'E' },
        { row: 0, col: 1, op: 'move_circle', dir: 'E', param: 50, direction: 'right' },
        { row: 0, col: 2, op: 'torso_track', dir: 'E' },
        { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.4 },
      ]);
      mech.boosterEnabled = false;
      mech.extraHeatSinks = 2;
      mech.parts.rightArmWeapon = 'medium_laser';
      mech.parts.leftArmWeapon = 'medium_laser';
      mech.parts.rightShoulderWeapon = 'shd_none';
      mech.parts.leftShoulderWeapon = 'shd_none';
      mech.weaponGroups = { G1: ['rightArm', 'leftArm'], G2: ['rightArm'], G3: ['leftArm'], G4: ['rightArm', 'leftArm'] };
      if (mech.romSlots) delete mech.romSlots.S3;
      mech.subroutines = mech.subroutines.map((s) =>
        s.slotId === 'S3'
          ? {
              slotId: 'S3',
              name: '背面旋回 (4×4)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_circle', dir: 'E', param: 50, direction: 'right' },
                { row: 0, col: 2, op: 'torso_track', dir: 'S' },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_1_pilot',
        name: '5-1 背面強襲 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
            { row: 3, col: 0, op: 'call_s3', dir: 'S', target: 'main', durationSec: 0.55 },
          ],
        },
      };
      return { mech, pilot };
    },
  },
  {
    id: 'p2_2_leg_sweep',
    part: 'part2_tactics',
    lessonNumber: 5,
    stageCode: '5-2',
    stepNumber: 14,
    controlTier: 'pilot_full',
    title: '5-2: 狙点を「脚」にして素早い敵の足を止めよう',
    subtitle: '攻撃マスの「狙点」を脚に変えて、逃げ回る敵の機動力を奪ってから撃破します',
    csConcept: '部位ごとの狙い撃ち（狙点指定）と脚破壊の効果',
    goal: '射撃マスの狙点を「脚」に設定し、敵高速機の脚を壊したうえで勝利しましょう',
    hint: '相手は軽量で動きが速く、硬い中央胴ばかり狙ってもなかなか倒れません。①「課題プログラム編集」の「サブルーチン S1」を開き、1行2列目の「脚:停止」を「脚:接近」に変えて距離を詰めましょう。②続いて 1行4列目の「撃:G1」マスをクリックし、右側に表示される設定の「狙点」を「中央胴」から「脚」へ変更してください。左右どちらかの脚を壊すと敵の足が止まりやすくなります。',
    modelSolutionSummary: 'サブルーチン S1 を「脚:接近」＋「腰:追尾」＋狙点「脚」の「撃:G1」に直すことで、敵の脚を集中的に壊して動きを止め、そのまま撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 20502,
    maxSeconds: 130,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      if (m.romSlots) delete m.romSlots.S1;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '胴撃ちバグ (5-2)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_stop', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.5, aimPoint: 'torso' },
              ],
            }
          : s
      );
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      if (m.romSlots) delete m.romSlots.S1;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '脚部掃射 (4×4)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_approach', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45, aimPoint: 'legs' },
              ],
            }
          : s
      );
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
  },
  {
    id: 'p2_3_arm_shield',
    part: 'part2_tactics',
    lessonNumber: 5,
    stageCode: '5-3',
    stepNumber: 15,
    controlTier: 'pilot_full',
    title: '5-3: 相手の「腕」を狙い、自分の弱い半身を盾受けで隠そう',
    subtitle: '右半身が脆い自機を「右脆い? ＋ 腰ひねり」で守りながら、敵の武器がついた右腕を先に破壊します',
    csConcept: '腰ひねりによる盾受け防御と、敵の武装破壊',
    goal: 'サブルーチン S5 に「右脆い?」＋「腰:左ひね／腰:右ひね」の防御を組み、攻撃 S1 の狙点を「腕」に変えて勝利しましょう',
    hint: '自機は右半身の装甲が薄いため、正面を向けたまま撃ち合うと先に倒されてしまいます。①まず機体 S1 の「脚:接近」を「脚:停止」に変えて密着戦を防ぎつつ、「撃:G1」マスの狙点を「腕」に変更して敵の主砲がある右腕を先に壊しましょう。②防御用の機体 S5 では「右脆い? → YES なら腰:右ひね（厚い左半身を前にして盾にする）／ NO なら腰:左ひね」を組み、③パイロット 6×6 で「被弾中? → CALL S5」とつなげば、受け流しながら撃ち勝てます。',
    modelSolutionSummary: '165m の撃ち合いで相撲を防ぎつつ、S1 の狙点「腕」で敵の右腕主砲を早期破壊し、被弾時は S5 の「右脆い?」＋腰ひねりで厚い左腕側を盾にして勝利します。',
    arenaPreset: 'urban_pillars',
    seed: 20503,
    maxSeconds: 90,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABH);
      m.controlTier = 'pilot_full';
      m.name = '盾受け訓練機 (5-3)';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      m.armor = {
        ...m.armor,
        rightArm: 35,
        rightShoulderFront: 35,
        leftArm: 140,
        leftShoulderFront: 140,
      };
      if (m.romSlots) {
        delete m.romSlots.S1;
        delete m.romSlots.S5;
      }
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '防御なし正面撃ち',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_approach', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.5, aimPoint: 'torso' },
              ],
            }
          : s.slotId === 'S5'
            ? {
                slotId: 'S5',
                name: '未実装防御 S5',
                gridSize: 4,
                cells: [
                  { row: 0, col: 0, op: 'start', dir: 'E' },
                  { row: 0, col: 1, op: 'torso_center', dir: 'S' },
                ],
              }
            : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_3_pilot',
        name: '5-3 棒立ちパイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABH);
      m.controlTier = 'pilot_full';
      m.name = '盾受け＆腕もぎ 模範 (5-3)';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm'],
        G2: ['rightArm'],
        G3: ['leftArm'],
        G4: ['rightArm', 'leftArm'],
      };
      m.armor = {
        ...m.armor,
        rightArm: 35,
        rightShoulderFront: 35,
        leftArm: 140,
        leftShoulderFront: 140,
      };
      if (m.romSlots) {
        delete m.romSlots.S1;
        delete m.romSlots.S5;
      }
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '腕狙い掃射 (4×4)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_stop', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45, aimPoint: 'arms' },
              ],
            }
          : s.slotId === 'S5'
            ? {
                slotId: 'S5',
                name: '腰ひねり盾受け (4×4)',
                gridSize: 4,
                cells: [
                  { row: 0, col: 0, op: 'start', dir: 'E' },
                  { row: 0, col: 1, op: 'if_right_armor_weaker', dir: 'S', elseDir: 'E' },
                  { row: 0, col: 2, op: 'torso_twist_l', dir: 'S' },
                  { row: 1, col: 1, op: 'torso_twist_r', dir: 'S' },
                ],
              }
            : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_3_pilot',
        name: '5-3 盾受け＆腕もぎ 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_incoming_fire', dir: 'E', elseDir: 'S' },
            { row: 1, col: 1, op: 'call_s5', dir: 'S', target: 'attacker', durationSec: 0.4 },
            { row: 2, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
            { row: 3, col: 0, op: 'call_s3', dir: 'S', target: 'main', param: 170, durationSec: 0.5 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_4_crit_combo',
    part: 'part2_tactics',
    lessonNumber: 6,
    stageCode: '6-1',
    stepNumber: 16,
    controlTier: 'pilot_full',
    title: '6-1: レーザーで装甲を剥がし、クリティカルでトドメを刺そう',
    subtitle: 'レーザーで外側の装甲を削ってから、マシンガンや散弾砲で内部へクリティカルを狙います',
    csConcept: '武器同士の役割分担（外装削り＋内部構造への大打撃）',
    goal: 'レーザーと「マシンガン」（または「散弾砲」）の両方を発射する連携を組み、内部が硬い演習機を撃破しましょう',
    hint: '「マシンガン」は、外装装甲が残っている間は威力が通らない代わりに、外装が剥がれた部位の内部へ当たると大ダメージ（クリティカル）が出ます。いまは G2（マシンガン）だけをその場から撃っているため、外装を破れません。①「課題プログラム編集」のパイロット 6×6 で「視界敵? → CALL S3（目標距離 110m 付近で近づく）→ CALL S1（攻撃）」と「熱>? 80% → CALL S4（冷却）」を並べましょう。②サブルーチン S1 側では「G1可? → 撃:G1（大口径レーザー）」と「G2可? → 撃:G2（マシンガン）」の両方が順番に回るように組めば撃破できます。',
    modelSolutionSummary: 'パイロット 6×6 で S3（110m へ接近）と S1 を呼び、S1 で G1（大口径レーザー）と G2（マシンガン）の両方を撃つことで、外装を剥がした部位へのクリティカル追撃で一気に倒します。',
    arenaPreset: 'urban_pillars',
    seed: 20601,
    maxSeconds: 95,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = 'CRIT訓練機 (6-1)';
      m.parts.rightArmWeapon = 'mg_light';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightArm'],
        G3: ['rightShoulder'],
        G4: ['rightArm', 'rightShoulder'],
      };
      if (m.romSlots) delete m.romSlots.S1;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: 'MG単独バグ (6-1)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_stop', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                // Bug: only fires G2 (mg_light) without G1 laser or closing in!
                { row: 0, col: 3, op: 'fire_group_2', dir: 'S', durationSec: 0.5 },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_4_pilot',
        name: '6-1 MG単独バグAI',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.7 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = '装甲剥離CRIT 模範 (6-1)';
      m.parts.rightArmWeapon = 'mg_light';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightArm'],
        G3: ['rightShoulder'],
        G4: ['rightArm', 'rightShoulder'],
      };
      if (m.romSlots) delete m.romSlots.S1;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '剥離＋CRIT追撃 (4×4)',
              gridSize: 4,
              cells: buildBasicDirectFireCells(),
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_4_pilot',
        name: '6-1 CRIT連携 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s3', dir: 'E', target: 'main', param: 110, durationSec: 0.25 },
            { row: 2, col: 2, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
            { row: 3, col: 0, op: 'call_s3', dir: 'S', target: 'main', param: 110, durationSec: 0.5 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_5_garage_rebuild',
    part: 'part2_tactics',
    lessonNumber: 6,
    stageCode: '6-2',
    stepNumber: 17,
    controlTier: 'pilot_full',
    title: '6-2: 欠陥機体を立て直そう（装備と装甲のバランス調整）',
    subtitle: '重量オーバー・前より後ろが厚い装甲・冷却不足の 3 つの欠陥を「課題機体装備・装甲」タブで直します',
    csConcept: '機体設計の基本（積載量・前後装甲の配分・冷却余裕）',
    goal: '積載上限内で有効な機体にし、「中央胴(前) ＞ 中央胴(後)」かつ「追加放熱シンク 1基以上」に整えて模擬戦に勝利しましょう',
    hint: 'この課題はプログラムではなく、機体そのものの設計に問題があります。エディタ上部の「課題機体装備・装甲」タブを開き、次の 3 つを直してください。①軽量シャーシ (35t) に重いキャノンを載せて重量オーバーしているため、「シャーシ」を「中量級 (最大 55t)」などに上げるか、武装を軽いレーザー類に変えて「有効」にします。②装甲配分が「中央胴(前) 25 / 中央胴(後) 100」と逆になっているので、正面から撃ち合えるよう前装甲を後ろより厚くします。③「追加放熱シンク」の +1 ボタンを押して 1 基以上載せます。',
    modelSolutionSummary: '総重量 55t 以内に収まる中量級バランス構成（中央胴(前) 200 ＞ 中央胴(後) 50、追加放熱シンク 1 基）へ直すことで、過熱や装甲不足を起こさず勝利します。',
    arenaPreset: 'urban_pillars',
    seed: 20602,
    maxSeconds: 140,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABL);
      m.controlTier = 'pilot_full';
      m.name = '欠陥過積載機 (6-2)';
      m.extraHeatSinks = 0;
      m.parts.rightArmWeapon = 'ac20';
      m.parts.leftArmWeapon = 'ac10';
      m.armor = {
        ...m.armor,
        torsoFront: 25,
        torsoRear: 100,
      };
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = 'リビルド完了機 模範 (6-2)';
      m.extraHeatSinks = 1;
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
  },
  {
    id: 'p2_6_range_control',
    part: 'part2_tactics',
    lessonNumber: 6,
    stageCode: '6-3',
    stepNumber: 18,
    controlTier: 'pilot_full',
    title: '6-3: 相手の射程外を保って引き撃ちしよう',
    subtitle: '近距離専用の「重キャノン砲」が届かない距離 (260m 以上) を保ち、大口径レーザーで安全に撃ち勝ちます',
    csConcept: '距離を一定に保つ制御（間合いの維持と引き撃ち）',
    goal: '「脚:後退」などを使って相手の射程外を保ち続け、重キャノン砲装備の敵に勝利しましょう',
    hint: '敵の「重キャノン砲」は 190m 以内に入ると非常に強力ですが、260m 以上離れればこちらの大口径レーザーだけが安全に届きます。いまは接近しすぎて敵の得意距離へ入ってしまっています。①「課題プログラム編集」で「サブルーチン S3」を開き、距離判定のパラメータ（目標距離）を 280〜310m 付近に引き上げて、近すぎるときは「脚:後退」で下がるようにしましょう。②さらに近距離に詰められたときの備えとして、S5 などに「距離<? 240m → YES なら脚:後退」を入れてパイロット 6×6 から呼ぶと確実です。',
    modelSolutionSummary: 'S3・S5 で 280〜310m の安全圏を保ち、240m 未満へ近づかれたら「脚:後退」で下がりながら大口径レーザーを撃つことで、敵の重キャノン砲を受けずに撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 20603,
    maxSeconds: 150,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder'],
      };
      if (m.romSlots) {
        delete m.romSlots.S1;
        delete m.romSlots.S3;
      }
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S3'
          ? {
              slotId: 'S3',
              name: '無謀なゼロ距離突撃',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_approach', dir: 'S' },
              ],
            }
          : s.slotId === 'S1'
            ? {
                slotId: 'S1',
                name: '接近射撃 (バグ)',
                gridSize: 4,
                cells: [
                  { row: 0, col: 0, op: 'start', dir: 'E' },
                  { row: 0, col: 1, op: 'move_approach', dir: 'E' },
                  { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                  { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.5 },
                ],
              }
            : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_6_pilot',
        name: '6-3 至近突撃バグAI',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder'],
      };
      if (m.romSlots) {
        delete m.romSlots.S1;
        delete m.romSlots.S3;
        delete m.romSlots.S5;
      }
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '遠距離引き撃ち (4×4)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_maintain', dir: 'E', param: 310 },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
              ],
            }
          : s.slotId === 'S3'
            ? {
                slotId: 'S3',
                name: '距離維持310 (4×4)',
                gridSize: 4,
                cells: buildBasicS3MoveCells(310),
              }
            : s.slotId === 'S5'
              ? {
                  slotId: 'S5',
                  name: '危険時後退 (4×4)',
                  gridSize: 4,
                  cells: [
                    { row: 0, col: 0, op: 'start', dir: 'E' },
                    { row: 0, col: 1, op: 'move_retreat', dir: 'E' },
                    { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                    { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.4 },
                  ],
                }
              : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_6_pilot',
        name: '6-3 アウトレンジ 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_enemy_dist_lt', dir: 'E', elseDir: 'S', param: 240 },
            { row: 2, col: 1, op: 'call_s5', dir: 'S', target: 'main', durationSec: 0.5 },
            { row: 3, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 3, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
            { row: 4, col: 0, op: 'call_s3', dir: 'S', target: 'main', param: 310, durationSec: 0.5 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_7_indirect_lrm',
    part: 'part2_tactics',
    lessonNumber: 7,
    stageCode: '7-1',
    stepNumber: 19,
    controlTier: 'pilot_full',
    title: '7-1: ビル越しに曲射ミサイルを撃ち込もう',
    subtitle: '高さ 15m のビルの裏に隠れた敵を、味方偵察機のレーダー情報を使って遠距離ミサイルで狙います',
    csConcept: '味方とのレーダー共有と、壁を越える曲射攻撃',
    goal: '遠距離ミサイル (G2) と S2 内の「ロック完了?」を使い、ビル裏にいる敵を時間内に撃破しましょう',
    hint: '目の前に高さ 15m のビルがあるため、自機の目視（視界敵?）では敵が見えず、直進するレーザーも壁に当たってしまいます。しかし味方の前衛偵察機が敵の位置をレーダーへ送ってくれているため、遠距離ミサイルならビルの上を飛び越えて当てられます。①「課題プログラム編集」のパイロット 6×6 にある「視界敵? → CALL S1」を消し、代わりに「レーダ? → YES なら CALL S2」を呼び出しましょう（熱対策の「熱>? → CALL S4」も入れておくと安心です）。②機体 S2 にはすでに「腰:追尾 → ロック完了? → G2可? → 撃:G2」が入っています。',
    modelSolutionSummary: '味方偵察機から共有された位置をパイロット 6×6 の「レーダ?」で受け取り、「CALL S2」でロック完了後に遠距離ミサイルを撃ち上げることで高さ 15m のビルを越えて敵を撃破します。',
    arenaPreset: 'urban_pillars',
    seed: 20701,
    maxSeconds: 65,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightArmWeapon = 'arm_none';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'lrm15';
      m.extraAmmo = { leftShoulder: 2 };
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['leftShoulder'],
        G3: ['rightShoulder'],
        G4: ['leftShoulder'],
      };
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_7_pilot',
        name: '7-1 直接視界依存バグ',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            // Bug: stands still and only fires direct laser when in visual LOS (blocked by 34m spire!)
            { row: 1, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 1, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.parts.rightArmWeapon = 'arm_none';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'lrm15';
      m.extraAmmo = { leftShoulder: 2 };
      m.weaponGroups = {
        G1: ['rightShoulder'],
        G2: ['leftShoulder'],
        G3: ['rightShoulder'],
        G4: ['leftShoulder'],
      };
      if (m.romSlots) delete m.romSlots.S2;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S2'
          ? {
              slotId: 'S2',
              name: '遮蔽曲射 LRM (4×4)',
              gridSize: 4,
              cells: buildBasicS2LrmCells(),
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_7_pilot',
        name: '7-1 LRM曲射 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_enemy_on_radar', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s2', dir: 'S', target: 'main', durationSec: 0.7 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_8_ams_defense',
    part: 'part2_tactics',
    lessonNumber: 7,
    stageCode: '7-2',
    stepNumber: 20,
    controlTier: 'pilot_full',
    title: '7-2: 飛んでくるミサイル弾幕を迎え撃ってかわそう',
    subtitle: 'ミサイル迎撃装置の装備と、パイロット 6×6 の「ミサイル飛来?」回避を組み合わせて距離を詰めます',
    csConcept: '迎撃装備（AMS）と危険検知による斜行回避・前進',
    goal: '「課題機体装備・装甲」タブで AMS 系迎撃装置を載せ、パイロット 6×6 に「ミサイル飛来?」の回避分岐を入れて敵機を撃破しましょう',
    hint: '敵の LRM 弾幕機は、遠距離から 20 発一斉のミサイル弾幕を連続で撃ってきます。いまのまま棒立ちだと撃ち負けてしまいます。①まず「課題機体装備・装甲」タブを開き、左胴に「ミサイル迎撃機関砲 AMS」（または「ミサイル迎撃レーザー LMS」／複合ポッド）を装備しましょう。②次に「課題プログラム編集」タブのパイロット 6×6 に「ミサイル飛来? → YES なら CALL S5」を追加し、機体 S5 には「脚:斜行 → 腰:追尾 → 撃:G1」を入れて弾を避けながら攻め込みましょう。さらに S3（目標距離 170m 付近で接近）と S1（攻撃）を組み合わせれば接近戦へ持ち込んで勝てます。',
    modelSolutionSummary: '左胴に「ミサイル迎撃機関砲 AMS」を載せて飛来弾を撃ち落としつつ、パイロット 6×6 で「ミサイル飛来? → CALL S5（斜行回避＋射撃）」と「CALL S3（170mへ接近）＋CALL S1」をつないで撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 20702,
    maxSeconds: 95,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = 'AMSなし訓練機 (7-2)';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'shd_none';
      m.weaponGroups = {
        G1: ['rightShoulder', 'rightArm'],
        G2: ['rightArm'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder', 'rightArm'],
      };
      m.armor = {
        ...m.armor,
        torsoFront: 80,
        rightShoulderFront: 50,
        leftShoulderFront: 50,
      };
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_8_pilot',
        name: '7-2 回避なしAI',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 1, col: 1, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = 'AMS迎撃 模範 (7-2)';
      m.parts.rightArmWeapon = 'medium_laser';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'ams_ballistic';
      m.weaponGroups = {
        G1: ['rightShoulder', 'rightArm'],
        G2: ['rightArm'],
        G3: ['rightShoulder'],
        G4: ['rightShoulder', 'rightArm'],
      };
      m.armor = {
        ...m.armor,
        torsoFront: 80,
        rightShoulderFront: 50,
        leftShoulderFront: 50,
      };
      if (m.romSlots) delete m.romSlots.S5;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S5'
          ? {
              slotId: 'S5',
              name: 'ミサイル緊急回避 (4×4)',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'move_evade', dir: 'E' },
                { row: 0, col: 2, op: 'torso_track', dir: 'E' },
                { row: 0, col: 3, op: 'fire_group_1', dir: 'S', durationSec: 0.45 },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_8_pilot',
        name: '7-2 AMS＋回避 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.5 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_incoming_missile', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s5', dir: 'S', target: 'main', durationSec: 0.45 },
            { row: 3, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 3, col: 1, op: 'call_s3', dir: 'E', target: 'main', param: 170, durationSec: 0.3 },
            { row: 3, col: 2, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.55 },
            { row: 4, col: 0, op: 'call_s3', dir: 'S', target: 'main', param: 170, durationSec: 0.5 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_9_ecm_hunter',
    part: 'part2_tactics',
    lessonNumber: 7,
    stageCode: '7-3',
    stepNumber: 21,
    controlTier: 'pilot_full',
    title: '7-3: ステルス妨害機を探し出して撃破しよう',
    subtitle: '探知装置や荷電粒子砲を載せて、レーダーを妨害する ECM ステルス機体を打ち破ります',
    csConcept: '妨害電波への対抗手段（探知補助と一時的な機能停止）',
    goal: '「課題機体装備・装甲」タブで「シーカーポッド」系または「荷電粒子砲」を装備し、ECM ステルス機に勝利しましょう',
    hint: '敵はステルス妨害電波 (ECM) を出しているため、遠くからレーダーやミサイルのロックができません。いまの機体は遠距離ミサイルしか積んでおらず、S2 でロックできずに負けてしまいます。①まず「課題機体装備・装甲」タブを開き、左胴に「シーカーポッド」（または「シーカーポッド＋AMS／LMS」）を装備して 240m 以内の ECM を打ち消すか、右腕に「荷電粒子砲」（命中すると数秒間 ECM を止められます）と直接撃てるレーザー類（G1 に登録）を載せましょう。②次に「課題プログラム編集」のパイロット 6×6 で S3 接近＋S1 攻撃（熱>? なら S4 冷却）を組めば確実に仕留められます。',
    modelSolutionSummary: '左胴に「シーカーポッド」、腕と右胴に「荷電粒子砲」とレーザー類を載せ、パイロット 6×6 で S3 接近＋S1 攻撃を行うことでステルス妨害を突破して撃破します。',
    arenaPreset: 'plains_ridge',
    seed: 20703,
    maxSeconds: 120,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = '対ECM未対策機 (7-3)';
      m.parts.rightArmWeapon = 'arm_none';
      m.parts.leftArmWeapon = 'arm_none';
      m.parts.rightShoulderWeapon = 'shd_none';
      m.parts.leftShoulderWeapon = 'lrm10';
      m.weaponGroups = {
        G1: ['leftShoulder'],
        G2: ['leftShoulder'],
        G3: ['leftShoulder'],
        G4: ['leftShoulder'],
      };
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_9_pilot',
        name: '7-3 対ECM失敗AI',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s2', dir: 'S', target: 'main', durationSec: 0.6 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      m.name = 'BAP対ECMハンター 模範 (7-3)';
      m.parts.rightArmWeapon = 'ppc';
      m.parts.leftArmWeapon = 'medium_laser';
      m.parts.rightShoulderWeapon = 'large_laser';
      m.parts.leftShoulderWeapon = 'bap_probe';
      m.extraHeatSinks = 2;
      m.weaponGroups = {
        G1: ['rightArm', 'leftArm', 'rightShoulder'],
        G2: ['rightShoulder'],
        G3: ['rightArm'],
        G4: ['rightArm', 'leftArm', 'rightShoulder'],
      };
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
  },
  {
    id: 'p2_10_pilot_transfer',
    part: 'part2_tactics',
    lessonNumber: 8,
    stageCode: '8-1',
    stepNumber: 22,
    controlTier: 'pilot_full',
    title: '8-1: 1 つの AI で軽量機と重量機を乗りこなそう',
    subtitle: 'いま作るパイロット 6×6 の AI だけで、軽量機 (LLB) と重量機 (XHD) のどちらの試合でも勝てるようにします',
    csConcept: '役割ベースの汎用設計（どの機体でも動く 6×6 AI）',
    goal: 'この課題で作成したパイロット 6×6 を使い、検証時の「軽量機 LLB 戦」と「重量機 XHD 戦」の両方に勝利しましょう',
    hint: 'テストを実行すると、あなたのパイロット 6×6 は自動で軽量機 (LLB) と重量機 (XHD) の両方に乗って戦います。いまは冷却用の「CALL S4」しか入っていないため攻撃も移動もできません。「熱>? 80% → CALL S4（熱<? 45% まで冷やす）」の下に、「視界敵? → YES なら CALL S3（近づく）＋ CALL S1（攻撃）／ NO なら CALL S3（探す）」という役割ごとの呼び分けを組んでみましょう。武器名に頼らない呼び方なら、どの機体に乗ってもその機体の武装で戦えます。',
    modelSolutionSummary: '熱管理（CALL S4）・索敵移動（CALL S3）・主攻撃（CALL S1）という共通の役割呼び出しだけでパイロット 6×6 を組むことで、軽量機・重量機のどちらに乗っても勝利できます。',
    arenaPreset: 'plains_ridge',
    seed: 20801,
    maxSeconds: 150,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_10_pilot',
        name: '8-1 不完全パイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s4', dir: 'S', target: 'main', durationSec: 0.7 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      const pilot: PilotProfile = {
        version: 2,
        id: 'sol_p2_10_pilot',
        name: '8-1 汎用乗り換え 模範',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'if_heat_above', dir: 'E', elseDir: 'S', param: 80 },
            { row: 1, col: 1, op: 'call_s4', dir: 'E', target: 'nearest', durationSec: 0.55 },
            { row: 1, col: 2, op: 'if_heat_below', dir: 'E', elseDir: 'W', param: 45 },
            { row: 2, col: 0, op: 'if_enemy_in_sight', dir: 'E', elseDir: 'S' },
            { row: 2, col: 1, op: 'call_s3', dir: 'E', target: 'nearest', param: 170, durationSec: 0.25 },
            { row: 2, col: 2, op: 'call_s1', dir: 'S', target: 'nearest', durationSec: 0.55 },
            { row: 3, col: 0, op: 'call_s3', dir: 'S', target: 'nearest', param: 170, durationSec: 0.5 },
          ],
        },
      };
      return { mech: m, pilot };
    },
  },
  {
    id: 'p2_11_squad_180t',
    part: 'part2_tactics',
    lessonNumber: 8,
    stageCode: '8-2',
    stepNumber: 23,
    controlTier: 'pilot_full',
    title: '8-2: 合計 180t 以内で 3 機小隊戦に勝とう',
    subtitle: '自機と味方 2 機（35t＋55t）の合計重量を 180t 以内に抑え、3対3 のチーム戦に勝利します',
    csConcept: '重量制限 (180t) の中での機体選びと小隊連携',
    goal: '自機の重量を 90t 以下（3機合計 180t 以下）にし、パイロット 6×6 で 3 種類以上のサブルーチンを呼び分けて 3対3 に勝利しましょう',
    hint: 'このチーム戦では味方 2 機（35t＋55t＝90t）と出撃するため、ルール上、自機は 90t 以下でなければなりません（初期状態の 55t 機体なら余裕で収まります）。いま負けている原因はパイロット 6×6 に「CALL S4」しかなく戦えないためです。「課題プログラム編集」のパイロット 6×6 で「冷却（CALL S4）」「移動（CALL S3）」「攻撃（CALL S1 や S2）」の 3 種類以上を呼び分けるように組めば、味方と連携して 3対3 に勝てます。',
    modelSolutionSummary: '55t の中量機 ABC（3機合計 145t）に、3 種類以上のサブルーチン（S1・S3・S4 等）を使い分けるパイロット 6×6 を乗せることで、小隊連携により 3対3 に勝利します。',
    arenaPreset: 'plains_ridge',
    seed: 20802,
    maxSeconds: 180,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_11_pilot',
        name: '8-2 未連携パイロット',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s4', dir: 'S', target: 'main', durationSec: 0.7 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
  },
  {
    id: 'p2_12_graduation_match',
    part: 'part2_tactics',
    lessonNumber: 8,
    stageCode: '8-3',
    stepNumber: 24,
    controlTier: 'pilot_full',
    title: '8-3: 修了記念 3対3 決戦',
    subtitle: '全 24 ステージの総仕上げです。180t 小隊を率いて強敵 3 機チームとの決戦に挑みましょう',
    csConcept: '総合仕上げ（機体バランス × パイロット 6×6 × 小隊連携）',
    goal: '自機 90t 以下（3機合計 180t 以下）かつ 3 種類以上のサブルーチン連携で、修了決戦 3対3 に勝利しましょう',
    hint: 'これまでの学びをすべて使う総仕上げです。いまは機体 S1 が「脚:停止」のまま攻撃できず、パイロット 6×6 も「CALL S1」を呼ぶだけになっています。①「サブルーチン S1」に「腰:追尾」と「G1可? → 撃:G1」（必要なら G2 も）を入れて攻撃できるように直し、②「パイロット 6×6」で「冷却（CALL S4）」「移動・距離調整（CALL S3）」「攻撃（CALL S1／S2）」など 3 種類以上を呼び分けられるように仕上げましょう。クリア後は下の提出用クリアコードをコピーして提出できます。',
    modelSolutionSummary: '熱管理・距離調整・武装切り替え・3 種類以上のサブルーチン連携を備えた機体と 6×6 パイロットで、180t 制限下の 3対3 決戦に勝利します。',
    arenaPreset: 'twin_mesas',
    seed: 20803,
    maxSeconds: 200,
    recommendedCamera: 'director',
    buildBrokenStarter: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      if (m.romSlots) delete m.romSlots.S1;
      m.subroutines = m.subroutines.map((s) =>
        s.slotId === 'S1'
          ? {
              slotId: 'S1',
              name: '停止バグ S1',
              gridSize: 4,
              cells: [
                { row: 0, col: 0, op: 'start', dir: 'E' },
                { row: 0, col: 1, op: 'wait', dir: 'S', durationSec: 1.0 },
              ],
            }
          : s
      );
      const pilot: PilotProfile = {
        version: 2,
        id: 'bug_p2_12_pilot',
        name: '8-3 初期状態',
        grid: {
          gridSize: 6,
          cells: [
            { row: 0, col: 0, op: 'start', dir: 'S' },
            { row: 1, col: 0, op: 'call_s1', dir: 'S', target: 'main', durationSec: 0.7 },
          ],
        },
      };
      return { mech: m, pilot };
    },
    buildModelSolution: () => {
      const m = structuredClone(PRESET_ABC);
      m.controlTier = 'pilot_full';
      return { mech: m, pilot: structuredClone(PILOT_BASIC) };
    },
  },
];
