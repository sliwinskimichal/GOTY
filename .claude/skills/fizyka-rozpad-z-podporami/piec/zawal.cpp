// Piec: zawalenie budowli policzone raz silnikiem Jolt Physics (Jorrit Rouwe, licencja MIT) i zapisane jako ruch brył. Do gry trafia tylko nagranie.
// Użycie: zawal wejscie.txt wyjscie.bin [próg prędkości ciosu = 8 m/s] [zasięg od taranu = 0.25] [zasięg od ziemi = 0.5]
// Wejście tworzy wejscie() z kod.mjs. Wyjście: na klatkę n razy x y z qx qy qz qw (float32)
#include <Jolt/Jolt.h>
#include <Jolt/RegisterTypes.h>
#include <Jolt/Core/Factory.h>
#include <Jolt/Core/TempAllocator.h>
#include <Jolt/Core/JobSystemThreadPool.h>
#include <Jolt/Physics/PhysicsSettings.h>
#include <Jolt/Physics/PhysicsSystem.h>
#include <Jolt/Physics/Collision/Shape/BoxShape.h>
#include <Jolt/Physics/Collision/Shape/CapsuleShape.h>
#include <Jolt/Physics/Collision/Shape/ConvexHullShape.h>
#include <Jolt/Physics/Collision/Shape/RotatedTranslatedShape.h>
#include <Jolt/Physics/Constraints/FixedConstraint.h>
#include <Jolt/Physics/Body/BodyCreationSettings.h>
#include <cstdio>
#include <cstdlib>
#include <cstdarg>
#include <vector>
#include <algorithm>
#include <mutex>
using namespace JPH;
static void Slad(const char *f, ...) { va_list l; va_start(l, f); vfprintf(stderr, f, l); va_end(l); fputc('\n', stderr); }
namespace W { constexpr ObjectLayer STOI = 0, RUSZA = 1; }
struct BP : BroadPhaseLayerInterface { uint GetNumBroadPhaseLayers() const override { return 2; } BroadPhaseLayer GetBroadPhaseLayer(ObjectLayer l) const override { return BroadPhaseLayer((BroadPhaseLayer::Type)l); }
#if defined(JPH_EXTERNAL_PROFILE) || defined(JPH_PROFILE_ENABLED)
  const char *GetBroadPhaseLayerName(BroadPhaseLayer) const override { return ""; }
#endif
};
struct OB : ObjectVsBroadPhaseLayerFilter { bool ShouldCollide(ObjectLayer a, BroadPhaseLayer b) const override { return a == W::RUSZA || (BroadPhaseLayer::Type)b == 1; } };
struct OO : ObjectLayerPairFilter { bool ShouldCollide(ObjectLayer a, ObjectLayer b) const override { return a == W::RUSZA || b == W::RUSZA; } };
// Bryły połączone całym stykiem nie zderzają się ze sobą, bo trzyma je więz. Gdy styk pęknie, od następnego kroku zderzają się normalnie
struct Sluch : ContactListener { int n, krok = 0; std::mutex mu; std::vector<float> cios; std::vector<char> ziem; std::vector<Vec3> gdzie; std::vector<int> piasek; std::vector<char> razem; explicit Sluch(int k) : n(k), cios(k, 0.f), ziem(k, 0), gdzie(k, Vec3::sZero()), piasek(k, -999), razem(k * k, 0) {}
  int nr(const Body &c) const { int i = int(c.GetUserData()) - 1; return i < n ? i : -1; }
  ValidateResult OnContactValidate(const Body &a, const Body &b, RVec3Arg, const CollideShapeResult &) override { int i = nr(a), j = nr(b); return i >= 0 && j >= 0 && razem[i * n + j] ? ValidateResult::RejectAllContactsForThisBodyPair : ValidateResult::AcceptAllContactsForThisBodyPair; }
  void lezy(const Body &a, const Body &b) { if (!a.IsStatic() && !b.IsStatic()) return; int i = nr(a.IsStatic() ? b : a); std::lock_guard<std::mutex> l(mu); if (i >= 0) piasek[i] = krok; }
  void OnContactAdded(const Body &a, const Body &b, const ContactManifold &m, ContactSettings &) override { lezy(a, b); RVec3 p = m.GetWorldSpaceContactPointOn1(0); float v = std::abs((a.GetPointVelocity(p) - b.GetPointVelocity(p)).Dot(m.mWorldSpaceNormal)); std::lock_guard<std::mutex> l(mu); for (const Body *c : {&a, &b}) { int i = nr(*c); if (i >= 0 && v > cios[i]) { cios[i] = v; gdzie[i] = Vec3(p); ziem[i] = a.IsStatic() || b.IsStatic(); } } }
  void OnContactPersisted(const Body &a, const Body &b, const ContactManifold &, ContactSettings &) override { lezy(a, b); } };
int main(int ac, char **av) { if (ac < 3) return 1; FILE *f = fopen(av[1], "r"); if (!f) return 2; auto L = [&] { double x = 0; if (fscanf(f, "%lf", &x) != 1) { fprintf(stderr, "koniec danych\n"); exit(3); } return float(x); };
  RegisterDefaultAllocator(); Trace = Slad; Factory::sInstance = new Factory(); RegisterTypes(); TempAllocatorImpl tmp(64 * 1024 * 1024); JobSystemThreadPool js(cMaxPhysicsJobs, cMaxPhysicsBarriers, 3);
  int n = int(L()); struct Br { float m; Vec3 c; Array<Vec3> P; }; std::vector<Br> B(n); for (auto &b : B) { b.m = L(); float x = L(), y = L(), z = L(); b.c = Vec3(x, y, z); int k = int(L()); for (int i = 0; i < k; i++) { x = L(); y = L(); z = L(); b.P.push_back(Vec3(x, y, z)); } }
  struct St { int i, j; float A; Vec3 p, n; Ref<FixedConstraint> w; float najw = 0, st = 0, f = 0, kiedy = -1; }; int ms = int(L()); std::vector<St> S(ms); for (auto &s : S) { s.i = int(L()); s.j = int(L()); s.A = L(); float x = L(), y = L(), z = L(); s.p = Vec3(x, y, z); x = L(); y = L(); z = L(); s.n = Vec3(x, y, z); }
  float tr = L(), tl = L(); float x = L(), y = L(), z = L(); Vec3 tp(x, y, z); x = L(); y = L(); z = L(); Vec3 tv(x, y, z); float T = L(), fps = L(); fclose(f);
  BP bp; OB ob; OO oo; PhysicsSystem ps; ps.Init(4096, 0, 65536, 20480, bp, ob, oo); ps.SetGravity(Vec3(0, -9.81f, 0)); Sluch sl(n); ps.SetContactListener(&sl); PhysicsSettings u; u.mNumVelocitySteps = 24; u.mNumPositionSteps = 4; ps.SetPhysicsSettings(u); BodyInterface &bi = ps.GetBodyInterfaceNoLock();
  BodyCreationSettings g(new BoxShape(Vec3(400, 5, 400)), RVec3(0, -5, 0), Quat::sIdentity(), EMotionType::Static, W::STOI); g.mFriction = .9f; bi.CreateAndAddBody(g, EActivation::DontActivate);
  std::vector<BodyID> id(n); for (int i = 0; i < n; i++) { ConvexHullShapeSettings h(B[i].P, .04f); auto r = h.Create(); if (r.HasError()) { fprintf(stderr, "bryła %d: %s\n", i, r.GetError().c_str()); return 4; } BodyCreationSettings s(r.Get(), RVec3(B[i].c), Quat::sIdentity(), EMotionType::Dynamic, W::RUSZA); s.mOverrideMassProperties = EOverrideMassProperties::CalculateInertia; s.mMassPropertiesOverride.mMass = B[i].m; s.mFriction = .75f; s.mRestitution = .04f; s.mLinearDamping = .01f; s.mAngularDamping = .12f; s.mMaxLinearVelocity = 200; s.mUserData = uint64(i + 1); s.mMotionQuality = EMotionQuality::LinearCast; id[i] = bi.CreateAndAddBody(s, EActivation::Activate); }
  // środek otoczki różni się od środka bryły, więc położenia liczymy względem układu kształtu
  const BodyLockInterfaceNoLock &bl = ps.GetBodyLockInterfaceNoLock(); auto cialo = [&](int i) { return i < 0 ? &Body::sFixedToWorld : bl.TryGetBody(id[i]); };
  for (auto &s : S) { FixedConstraintSettings c; c.mAutoDetectPoint = false; c.mPoint1 = c.mPoint2 = RVec3(s.p); s.w = static_cast<FixedConstraint *>(c.Create(*cialo(s.i), *cialo(s.j))); ps.AddConstraint(s.w); }
  BodyCreationSettings t(new RotatedTranslatedShape(Vec3::sZero(), Quat::sRotation(Vec3::sAxisX(), .5f * JPH_PI), new CapsuleShape(tl, tr)), RVec3(tp), Quat::sIdentity(), EMotionType::Kinematic, W::RUSZA); t.mFriction = .35f; t.mRestitution = 0; BodyID tid = bi.CreateAndAddBody(t, EActivation::Activate); bi.SetLinearVelocity(tid, Vec3::sZero()); ps.OptimizeBroadPhase();
  const int PK = 4; const float dt = 1.f / (fps * PK); FILE *o = fopen(av[2], "wb"); int pekl = 0; auto pisz = [&] { for (int i = 0; i < n; i++) { RVec3 p = bi.GetPosition(id[i]); Quat q = bi.GetRotation(id[i]); float v[7] = { float(p.GetX()), float(p.GetY()), float(p.GetZ()), q.GetX(), q.GetY(), q.GetZ(), q.GetW() }; fwrite(v, 4, 7, o); } };
  auto lacz = [&] { std::fill(sl.razem.begin(), sl.razem.end(), 0); for (auto &q : S) if (q.i >= 0 && q.j >= 0 && q.w->GetEnabled()) sl.razem[q.i * n + q.j] = sl.razem[q.j * n + q.i] = 1; }; lacz();
  // styk puszcza tylko od ciosu: promień zniszczenia rośnie z prędkością zderzenia. Naprężeń z więzów nie używamy, bo w dużej sieci sztywnych więzów są fałszywe
  const float V0 = ac > 3 ? float(atof(av[3])) : 8.f, KR = ac > 4 ? float(atof(av[4])) : .25f, KZ = ac > 5 ? float(atof(av[5])) : .5f; float czas = 0; auto krok = [&](int tryb) { sl.krok++; std::fill(sl.cios.begin(), sl.cios.end(), 0.f); ps.Update(dt, 1, &tmp, &js); if (tryb) for (auto &s : S) if (s.w->GetEnabled()) { Vec3 sp = s.i < 0 ? s.p : Vec3(bi.GetPosition(id[s.i]) + bi.GetRotation(id[s.i]) * (s.p - B[s.i].c)); bool pek = false; for (int i = 0; i < n && !pek; i++) if (sl.cios[i] > V0) pek = (sp - sl.gdzie[i]).Length() < (sl.ziem[i] ? KZ : KR) * (sl.cios[i] - V0) / std::sqrt(std::max(1.f, s.A / 8.f)); if (pek) { s.w->SetEnabled(false); s.kiedy = czas; pekl++; if (s.i >= 0) bi.ActivateBody(id[s.i]); if (s.j >= 0) bi.ActivateBody(id[s.j]); } } lacz(); };
  for (int i = 0; i < 120; i++) krok(1); fprintf(stderr, "samo stanie: pękło %d\n", pekl);
  bi.SetLinearVelocity(tid, tv); int kl = int(T * fps); auto wysp = [&] { std::vector<int> o(n); for (int i = 0; i < n; i++) o[i] = i; auto kor = [&](int x) { while (o[x] != x) x = o[x] = o[o[x]]; return x; }; for (auto &s : S) if (s.i >= 0 && s.j >= 0 && s.w->GetEnabled()) o[kor(s.i)] = kor(s.j); int c = 0; for (int i = 0; i < n; i++) c += kor(i) == i; return c; }; fprintf(stderr, "osobnych brył:"); for (int k = 0; k <= kl; k++) { if (k % 15 == 0) fprintf(stderr, " %.1fs %d", k / fps, wysp()); pisz(); // po uderzeniu taran nurkuje, inaczej pchałby gruz przed sobą bez końca; piasek hamuje te bryły, które na nim leżą
    if (float(bi.GetPosition(tid).GetZ()) + tl + tr > 24.f) bi.SetLinearVelocity(tid, tv + Vec3(0, -22.f, 0)); for (int i = 0; i < n; i++) if (auto *c = bl.TryGetBody(id[i])) { bool lezy = sl.krok - sl.piasek[i] < 6; float h = lezy ? std::clamp((czas - 1.2f) / 2.5f, 0.f, 1.f) : 0.f; c->GetMotionProperties()->SetLinearDamping(.02f + 2.2f * h); c->GetMotionProperties()->SetAngularDamping(.12f + 2.8f * h); }
    for (int i = 0; i < PK; i++) { krok(1); czas += dt; } } fclose(o); int ak = 0; for (auto i : id) ak += bi.IsActive(i); fputc(10, stderr); { int h[10] = {}; for (auto &s : S) if (s.kiedy >= 0) h[std::min(9, int(s.kiedy))]++; fprintf(stderr, "pęknięcia w kolejnych sekundach:"); for (int v : h) fprintf(stderr, " %d", v); fputc('\n', stderr); }
  fprintf(stderr, "klatek %d, pękło %d z %d styków, w ruchu na końcu %d\n", kl + 1, pekl, ms, ak); return 0; }
