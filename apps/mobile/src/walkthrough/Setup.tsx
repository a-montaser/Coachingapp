import { useEffect, useState, type ReactNode } from 'react';
import { setTracking, tracking } from '@/data/analytics';
import { ImageBackground, Modal, ScrollView, View } from 'react-native';
import { light } from '@cfa/tokens';
import Slider from '@react-native-community/slider';
import { catalog, categories, formats, levels, photos } from './catalog';
import { lesson, level, toggle, type Profile } from './model';
import {
  Bar,
  Body,
  Check,
  Choice,
  Copy,
  Foot,
  Icon,
  Link,
  Logo,
  Photo,
  Primary,
  Round,
  Sub,
  Tap,
  Thumb,
  Title,
  blue,
  center,
  circle,
  navy,
  pad,
  row,
  spread,
  w,
  white,
  type Format,
  type Skill,
} from './ui';

export function Welcome({
  top,
  bottom,
  start,
  access,
  signedIn,
  browse,
}: {
  top: number;
  bottom: number;
  start: () => void;
  access: () => void;
  signedIn: boolean;
  browse: () => void;
}) {
  return (
    <ScrollView
      style={{ backgroundColor: navy }}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: bottom }}
      bounces={false}
    >
      <ImageBackground
        source={photos.hero}
        style={{ flex: 1, minHeight: 75 * w, paddingTop: Math.max(top, 8 * w), alignItems: 'center' }}
      >
        <Logo invert size={37} />
      </ImageBackground>
      <View
        style={{
          backgroundColor: navy,
          marginTop: -6 * w,
          borderTopLeftRadius: 9 * w,
          borderTopRightRadius: 9 * w,
          paddingHorizontal: 6.5 * w,
          paddingTop: 7.2 * w,
        }}
      >
        <View
          style={{
            ...circle(19),
            position: 'absolute',
            top: -10 * w,
            right: 6 * w,
            backgroundColor: blue,
            transform: [{ rotate: '12deg' }],
          }}
        >
          <Logo mark invert size={8} />
        </View>
        <Copy bold size={12.9} color={white} style={{ letterSpacing: -0.71 * w, lineHeight: 13.3 * w }}>
          What’s your{'\n'}next Khatwa?
        </Copy>
        <Copy
          size={4.3}
          color={white}
          style={{ marginTop: 3.6 * w, marginBottom: 6.3 * w, lineHeight: 6.1 * w }}
        >
          Join a local workshop or find a tutor for something you’ve always wanted to try.
        </Copy>
        <Primary invert label="Find my next step" on={start} />
        <View style={{ ...spread, marginTop: 1.8 * w }}>
          <Link color={white} label={signedIn ? 'Explore sessions' : 'Browse as a guest'} on={browse} />
          <Link color={white} label={signedIn ? 'My bookings' : 'Sign in'} on={access} />
        </View>
      </View>
    </ScrollView>
  );
}
export type Step = 'interests' | 'levels' | 'format';
type Props = {
  step: Step;
  p: Profile;
  set: (p: Profile) => void;
  editing: boolean;
  back: () => void;
  browse: () => void;
  next: (s: Step) => void;
  save: (p: Profile) => void;
  bottom: number;
  reduced: boolean;
};
export function Setup({ step, p, set, editing, back, browse, next, save, bottom, reduced }: Props) {
  const [picker, open] = useState<keyof typeof categories>();
  const [draft, choose] = useState<Skill[]>([]);
  const n = p.interests.length;
  const cancel = editing && step === 'interests';
  const skip = () => {
    if (step === 'interests') return cancel ? back() : browse();
    if (step === 'levels') return next('format');
    save({ ...p, format: 'all' });
  };
  const submit = () => {
    if (step === 'format') return save(p);
    if (step === 'levels') return next('format');
    if (n) return next('levels');
    if (editing) return save({ ...p, levels: {}, format: 'all' });
    browse();
  };
  return (
    <>
      <Bar
        back={back}
        step={step === 'interests' ? 1 : step === 'levels' ? 2 : 3}
        end={<Link label={cancel ? 'Cancel' : 'Skip'} on={skip} />}
      />
      <Body>
        {step === 'interests' ? (
          <>
            <Title>What interests you?</Title>
            <Sub>Pick a category to explore the skills inside.</Sub>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                columnGap: 2.5 * w,
                rowGap: 7 * w,
                marginTop: 9 * w,
              }}
            >
              {(Object.keys(categories) as (keyof typeof categories)[]).map((k) => {
                const group = categories[k],
                  selected = group.skills.filter((x) => p.interests.includes(x)),
                  first = selected[0];
                return (
                  <Tap
                    key={k}
                    label={group.name + ', ' + selected.length + ' selected'}
                    selected={!!first}
                    on={() => {
                      choose(p.interests);
                      open(k);
                    }}
                    style={{ width: 27.4 * w, alignItems: 'center', gap: 3 * w }}
                  >
                    <View style={{ ...circle(20.5), borderWidth: first ? 0 : 1, borderColor: navy }}>
                      {first ? (
                        <>
                          <Photo skill={first} width={20.5} height={20.5} r={11} />
                          <View
                            style={{
                              ...circle(23.3),
                              position: 'absolute',
                              borderWidth: 0.8 * w,
                              borderColor: blue,
                            }}
                          />
                          <View
                            style={{
                              ...circle(6.9),
                              position: 'absolute',
                              bottom: -0.7 * w,
                              right: -w,
                              backgroundColor: navy,
                              borderWidth: 2,
                              borderColor: white,
                            }}
                          >
                            <Copy bold size={3.4} color={white}>
                              {selected.length}
                            </Copy>
                          </View>
                        </>
                      ) : (
                        <Icon name={k} size={9.43 * w} />
                      )}
                    </View>
                    <Copy fit bold size={3.8}>
                      {group.name}
                    </Copy>
                  </Tap>
                );
              })}
            </View>
          </>
        ) : step === 'levels' ? (
          <>
            <Title>Where are you starting?</Title>
            <Sub>Set your level to preview a lesson for each skill.</Sub>
            {p.interests.map((k) => (
              <View key={k} style={{ marginTop: 6 * w }}>
                <View style={row}>
                  <Thumb skill={k} />
                  <Copy size={4.5} bold style={{ flex: 1 }}>
                    {catalog[k][0]}
                  </Copy>
                  <Copy size={3.7}>{levels[level(p, k)]}</Copy>
                </View>
                <View style={{ ...center, height: Math.max(44, 11.4 * w) }}>
                  {/* Keep the native slider fully hittable. Only its artwork is covered. */}
                  <Slider
                    style={{ width: '100%', height: Math.max(44, 11.4 * w) }}
                    accessibilityLabel={catalog[k][0]}
                    accessibilityValue={{ text: levels[level(p, k)] }}
                    tapToSeek
                    minimumValue={0}
                    maximumValue={3}
                    step={1}
                    value={level(p, k)}
                    onValueChange={(v) => set({ ...p, levels: { ...p.levels, [k]: v } })}
                  />
                  <View
                    pointerEvents="none"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: white,
                      justifyContent: 'center',
                    }}
                  >
                    <View style={{ ...spread, position: 'absolute', left: 3 * w, right: 3 * w }}>
                      <View
                        style={{
                          position: 'absolute',
                          width: '100%',
                          backgroundColor: blue,
                          opacity: 0.18,
                          height: w,
                        }}
                      />
                      <View
                        style={{
                          position: 'absolute',
                          width: `${(level(p, k) * 100) / 3}%`,
                          height: w,
                          backgroundColor: blue,
                        }}
                      />
                      {levels.map((l, i) => (
                        <View
                          key={l}
                          style={{
                            ...circle(2),
                            marginHorizontal: -w,
                            backgroundColor: white,
                            borderColor: blue,
                            borderWidth: 1.5,
                          }}
                        />
                      ))}
                      <View
                        style={{
                          ...circle(6),
                          position: 'absolute',
                          left: `${(level(p, k) * 100) / 3}%`,
                          marginLeft: -3 * w,
                          borderWidth: 1.5,
                          borderColor: blue,
                          backgroundColor: white,
                        }}
                      >
                        <View style={{ ...circle(4.3), backgroundColor: blue }} />
                      </View>
                    </View>
                  </View>
                </View>
                <View style={{ ...spread, marginTop: -1.6 * w }}>
                  <Copy size={3.15}>New to this</Copy>
                  <Copy size={3.15}>Advanced</Copy>
                </View>
                <View style={{ ...row, gap: 1.5 * w, marginTop: 2.2 * w }}>
                  <Icon name="spark" color={blue} size={4 * w} />
                  <Copy size={3.7}>{lesson(p, k)}</Copy>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            <Title>How do you like to learn?</Title>
            <Sub>We’ll show your preferred format first.</Sub>
            <View style={{ gap: 3 * w, marginTop: 7 * w }}>
              {(['group', 'private', 'all'] as Format[]).map((k) => (
                <Choice key={k} selected={p.format === k} on={() => set({ ...p, format: k })}>
                  <Icon name={k} size={8 * w} />
                  <View style={{ flex: 1 }}>
                    <Copy size={4.65} bold>
                      {formats[k][0]}
                    </Copy>
                    <Copy size={3.5}>{formats[k][1]}</Copy>
                  </View>
                </Choice>
              ))}
            </View>
            <View style={{ ...row, justifyContent: 'center', gap: 0, marginTop: 10 * w }}>
              <View style={{ transform: [{ rotate: '-7deg' }] }}>
                <Photo skill="pasta" width={39.4} height={31} r={5} />
              </View>
              <View
                style={{
                  marginLeft: -6 * w,
                  transform: [{ rotate: '8deg' }],
                  borderWidth: w,
                  borderColor: white,
                  borderRadius: 5 * w,
                }}
              >
                <Photo skill="guitar" width={38} height={29} r={4} />
              </View>
            </View>
          </>
        )}
      </Body>
      <Foot>
        {step === 'interests' && n > 0 && (
          <Copy size={3.7} style={{ textAlign: 'center', marginBottom: 3.5 * w }}>
            {n} {n === 1 ? 'skill' : 'skills'} selected
          </Copy>
        )}
        <Primary
          label={
            step === 'format'
              ? 'See my profile'
              : n
                ? 'Continue'
                : editing
                  ? 'Save without interests'
                  : 'Explore all sessions'
          }
          on={submit}
        />
      </Foot>
      {picker && (
        <Modal transparent animationType={reduced ? 'none' : 'slide'} onRequestClose={() => open(undefined)}>
          <View style={{ flex: 1, justifyContent: 'flex-end' }}>
            <Tap
              on={() => open(undefined)}
              label="Cancel"
              style={{ position: 'absolute', inset: 0, backgroundColor: light.scrim }}
            >
              <View />
            </Tap>
            <View
              style={{
                backgroundColor: white,
                borderTopLeftRadius: 9 * w,
                borderTopRightRadius: 9 * w,
                paddingHorizontal: pad,
                paddingTop: 5 * w,
                paddingBottom: Math.max(bottom, 5 * w),
                maxHeight: '96%',
              }}
            >
              <View style={spread}>
                <Title>{categories[picker].name}</Title>
                <Round icon="close" label="Cancel" on={() => open(undefined)} />
              </View>
              <Copy>Choose as many as you like.</Copy>
              <ScrollView style={{ marginVertical: 4 * w }}>
                {categories[picker].skills.map((k) => (
                  <Tap
                    key={k}
                    on={() => choose(toggle(draft, k))}
                    selected={draft.includes(k)}
                    style={{ ...row, paddingVertical: 2 * w, minHeight: 48 }}
                  >
                    <Thumb skill={k} />
                    <Copy bold style={{ flex: 1 }}>
                      {catalog[k][0]}
                    </Copy>
                    <Check active={draft.includes(k)} />
                  </Tap>
                ))}
              </ScrollView>
              <Primary
                label="Done"
                on={() => {
                  set({ ...p, interests: draft });
                  open(undefined);
                }}
              />
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}
export function LearningProfile({
  p,
  dock,
  edit,
  matches,
  account,
  signedIn,
  bookings,
}: {
  p: Profile;
  dock: ReactNode;
  edit: () => void;
  matches: () => void;
  account: () => void;
  signedIn: boolean;
  bookings: () => void;
}) {
  const [sharing, share] = useState(true);
  useEffect(() => {
    void tracking().then(share);
  }, []);
  return (
    <>
      <Bar label="Learning profile" />
      <Body>
        <View
          style={{
            backgroundColor: navy,
            overflow: 'hidden',
            borderRadius: 6 * w,
            paddingHorizontal: 5 * w,
            paddingVertical: 7 * w,
            marginTop: 2 * w,
            marginBottom: 5 * w,
          }}
        >
          <View style={{ position: 'absolute', right: 5 * w, top: 5 * w, transform: [{ rotate: '10deg' }] }}>
            <Logo mark invert size={16} />
          </View>
          <Title color={white}>Your skills</Title>
          <Copy size={3.7} color={white} style={{ marginTop: 2 * w }}>
            {p.format === 'all' ? 'Workshops & private lessons' : formats[p.format][0]}
          </Copy>
        </View>
        {p.interests.length ? (
          p.interests.map((k) => (
            <View key={k} style={{ ...row, marginBottom: 5 * w }}>
              <Thumb skill={k} size={14} />
              <View style={{ flex: 1 }}>
                <Copy size={4.5} bold>
                  {catalog[k][0]}
                </Copy>
                <Copy size={3.55}>{lesson(p, k)}</Copy>
              </View>
              <Copy bold size={3.55}>
                {levels[level(p, k)]}
              </Copy>
            </View>
          ))
        ) : (
          <Sub>Choose your interests to get personalized matches.</Sub>
        )}
        <View style={{ alignItems: 'flex-start' }}>
          <Link label="Edit interests and levels" underline icon="edit" on={edit} />
          <Link underline icon="calendar" label="My bookings" on={bookings} />
          <Link underline icon="private" label={signedIn ? 'My account' : 'Sign in'} on={account} />
        </View>
        <Tap
          selected={sharing}
          label="Share anonymous usage data"
          on={() => {
            share(!sharing);
            void setTracking(!sharing);
          }}
          style={{ ...row, alignItems: 'flex-start', marginTop: 5 * w }}
        >
          <Check active={sharing} />
          <View style={{ flex: 1 }}>
            <Copy bold>Share anonymous usage data</Copy>
            <Copy size={3.6}>
              Which screens you open and where booking gets stuck. Never your name or number.
            </Copy>
          </View>
        </Tap>
      </Body>
      <Foot>
        <Primary label="See my matches" on={matches} />
      </Foot>
      {dock}
    </>
  );
}
