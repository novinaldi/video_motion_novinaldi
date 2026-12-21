import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import {
  BarChart3,
  Building2,
  Camera,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Home,
  Images,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Package,
  Phone,
  Receipt,
  Save,
  Share2,
  ShieldCheck,
  User,
  UserCircle2,
  Users,
} from "lucide-react";
import { MODUL12_CONFIG } from "../constants/modul12Config";

export interface MockProfilScreenProps {
  displayName: string;
  displayEmail: string;
  displayNoHp: string;
  inputName: string;
  inputEmail: string;
  inputNoHp: string;
  activeSegment: "profil" | "password";
  focusedField?:
    | "name"
    | "email"
    | "noHp"
    | "currentPass"
    | "newPass"
    | "confirmPass"
    | null;
  currentPassDots?: number;
  newPassDots?: number;
  confirmPassDots?: number;
  showPhoto?: boolean;
  uploadingPhoto?: boolean;
  savingForm?: boolean;
  tapTarget?: "saveProfil" | "tabPassword" | "savePassword" | "kamera" | "galeri" | null;
  alertPopup?: {
    title: string;
    message: string;
    accent?: string;
  } | null;
  scrollY?: number;
}

export const MockProfilScreen: React.FC<MockProfilScreenProps> = ({
  displayName,
  displayEmail,
  displayNoHp,
  inputName,
  inputEmail,
  inputNoHp,
  activeSegment,
  focusedField = null,
  currentPassDots = 0,
  newPassDots = 0,
  confirmPassDots = 0,
  showPhoto = false,
  uploadingPhoto = false,
  savingForm = false,
  tapTarget = null,
  alertPopup = null,
  scrollY = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#F8FAFC",
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        position: "relative",
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          height: 46,
          background: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
          Profil Akun
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "#2563EB",
            background: "#EFF6FF",
            padding: "3px 8px",
            borderRadius: 99,
          }}
        >
          NovinaldiApp
        </span>
      </div>

      {/* Scrollable Body */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          padding: "12px 14px",
          position: "relative",
        }}
      >
        <div
          style={{
            transform: `translateY(-${scrollY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {/* Profile Header Card */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 18,
              padding: "14px 14px 12px",
              border: "1px solid #E2E8F0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              boxShadow: "0 4px 12px rgba(15, 23, 42, 0.05)",
            }}
          >
            {/* Avatar 92x92 */}
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 41,
                background: "#EFF6FF",
                border: showPhoto ? "2.5px solid #10B981" : "2px solid #DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
                overflow: "hidden",
                position: "relative",
              }}
            >
              {showPhoto ? (
                <Img
                  src={staticFile(MODUL12_CONFIG.cartoonFallbackPath)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 8%",
                  }}
                />
              ) : (
                <User size={36} color="#2563EB" />
              )}

              {uploadingPhoto && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(15, 23, 42, 0.52)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Loader2
                    size={26}
                    color="#FFFFFF"
                    style={{ transform: `rotate(${frame * 9}deg)` }}
                  />
                </div>
              )}
            </div>

            <div style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
              {displayName}
            </div>
            <div
              style={{
                fontSize: 11.5,
                color: "#64748B",
                textAlign: "center",
                lineHeight: 1.35,
                marginTop: 2,
              }}
            >
              Email: {displayEmail}
              <br />
              Nomor HP: {displayNoHp}
            </div>

            {/* Kamera & Galeri Buttons */}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginTop: 10,
                width: "100%",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 35,
                  borderRadius: 10,
                  background: tapTarget === "kamera" ? "#DBEAFE" : "#EFF6FF",
                  border:
                    tapTarget === "kamera"
                      ? "1.5px solid #2563EB"
                      : "1px solid #BFDBFE",
                  transform: `scale(${tapTarget === "kamera" ? 0.94 : 1})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  color: "#2563EB",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Camera size={15} color="#2563EB" />
                <span>Kamera</span>
              </div>

              <div
                style={{
                  flex: 1,
                  height: 35,
                  borderRadius: 10,
                  background: tapTarget === "galeri" ? "#DBEAFE" : "#EFF6FF",
                  border:
                    tapTarget === "galeri"
                      ? "1.5px solid #2563EB"
                      : "1px solid #BFDBFE",
                  transform: `scale(${tapTarget === "galeri" ? 0.94 : 1})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  color: "#2563EB",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Images size={15} color="#2563EB" />
                <span>Galeri</span>
              </div>
            </div>

            <div
              style={{
                fontSize: 10,
                color: showPhoto ? "#059669" : "#64748B",
                fontWeight: showPhoto ? 700 : 500,
                marginTop: 6,
                textAlign: "center",
              }}
            >
              {showPhoto
                ? "✓ user_2.webp (13 KB) dimuat lewat expo-image"
                : "JPG/PNG/WebP • Maks 5 MB • Konversi ke WebP ringan"}
            </div>
          </div>

          {/* Segment Switcher */}
          <div
            style={{
              display: "flex",
              background: "#E2E8F0",
              borderRadius: 12,
              padding: 3,
              gap: 3,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 34,
                borderRadius: 9,
                background:
                  activeSegment === "profil" ? "#FFFFFF" : "transparent",
                boxShadow:
                  activeSegment === "profil"
                    ? "0 2px 4px rgba(15,23,42,0.08)"
                    : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                fontSize: 11.5,
                fontWeight: activeSegment === "profil" ? 800 : 600,
                color: activeSegment === "profil" ? "#2563EB" : "#64748B",
              }}
            >
              <UserCircle2 size={15} />
              <span>Data Profil</span>
            </div>

            <div
              style={{
                flex: 1,
                height: 34,
                borderRadius: 9,
                background:
                  activeSegment === "password" ? "#FFFFFF" : "transparent",
                boxShadow:
                  activeSegment === "password"
                    ? "0 2px 4px rgba(15,23,42,0.08)"
                    : "none",
                transform: `scale(${tapTarget === "tabPassword" ? 0.94 : 1})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                fontSize: 11.5,
                fontWeight: activeSegment === "password" ? 800 : 600,
                color: activeSegment === "password" ? "#2563EB" : "#64748B",
              }}
            >
              <KeyRound size={15} />
              <span>Ganti Sandi</span>
            </div>
          </div>

          {/* Form Card */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 16,
              padding: "12px 13px",
              border: "1px solid #E2E8F0",
              display: "flex",
              flexDirection: "column",
              gap: 9,
            }}
          >
            {activeSegment === "profil" ? (
              <>
                <AppInputRow
                  label="Nama Lengkap"
                  value={inputName}
                  icon={<User size={15} color="#64748B" />}
                  focused={focusedField === "name"}
                />
                <AppInputRow
                  label="Alamat Email"
                  value={inputEmail}
                  icon={<Mail size={15} color="#64748B" />}
                  focused={focusedField === "email"}
                />
                <AppInputRow
                  label="Nomor HP / WhatsApp"
                  value={inputNoHp}
                  icon={<Phone size={15} color="#64748B" />}
                  focused={focusedField === "noHp"}
                />
                <div
                  style={{
                    height: 40,
                    borderRadius: 11,
                    background: savingForm ? "#60A5FA" : "#2563EB",
                    transform: `scale(${tapTarget === "saveProfil" ? 0.95 : 1})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    color: "#FFFFFF",
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginTop: 2,
                    boxShadow: "0 6px 16px rgba(37, 99, 235, 0.25)",
                  }}
                >
                  {savingForm ? (
                    <Loader2
                      size={16}
                      style={{ transform: `rotate(${frame * 9}deg)` }}
                    />
                  ) : (
                    <>
                      <Save size={15} />
                      <span>Simpan Perubahan Profil</span>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <AppInputRow
                  label="Kata Sandi Saat Ini"
                  value={"•".repeat(currentPassDots)}
                  placeholder="Masukkan kata sandi lama"
                  icon={<Lock size={15} color="#64748B" />}
                  focused={focusedField === "currentPass"}
                  rightIcon={<Eye size={15} color="#64748B" />}
                />
                <AppInputRow
                  label="Kata Sandi Baru"
                  value={"•".repeat(newPassDots)}
                  placeholder="Minimal 6 karakter"
                  icon={<KeyRound size={15} color="#64748B" />}
                  focused={focusedField === "newPass"}
                  rightIcon={<EyeOff size={15} color="#64748B" />}
                />
                <AppInputRow
                  label="Konfirmasi Kata Sandi Baru"
                  value={"•".repeat(confirmPassDots)}
                  placeholder="Ulangi kata sandi baru"
                  icon={<CheckCircle2 size={15} color="#64748B" />}
                  focused={focusedField === "confirmPass"}
                  rightIcon={<EyeOff size={15} color="#64748B" />}
                />
                <div
                  style={{
                    height: 40,
                    borderRadius: 11,
                    background: savingForm ? "#60A5FA" : "#2563EB",
                    transform: `scale(${tapTarget === "savePassword" ? 0.95 : 1})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    color: "#FFFFFF",
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginTop: 2,
                  }}
                >
                  {savingForm ? (
                    <Loader2
                      size={16}
                      style={{ transform: `rotate(${frame * 9}deg)` }}
                    />
                  ) : (
                    <>
                      <ShieldCheck size={15} />
                      <span>Perbarui Kata Sandi</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Logout Button */}
          <div
            style={{
              height: 40,
              borderRadius: 12,
              background: "#FEF2F2",
              border: "1px solid #FECACA",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              color: "#DC2626",
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <LogOut size={16} color="#DC2626" />
            <span>Keluar dari Akun</span>
          </div>
        </div>

        {/* Native Alert Modal */}
        {alertPopup && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(15, 23, 42, 0.30)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 20,
              zIndex: 35,
            }}
          >
            <div
              style={{
                width: "100%",
                background: "#FFFFFF",
                borderRadius: 18,
                padding: "16px 14px",
                border: `2px solid ${alertPopup.accent || "#10B981"}`,
                boxShadow: "0 20px 44px rgba(15, 23, 42, 0.28)",
                textAlign: "center",
              }}
            >
              <CheckCircle2
                size={34}
                color={alertPopup.accent || "#059669"}
                style={{ margin: "0 auto 6px" }}
              />
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  color: "#0F172A",
                  marginBottom: 4,
                }}
              >
                {alertPopup.title}
              </div>
              <div style={{ fontSize: 11.5, color: "#475569", lineHeight: 1.4 }}>
                {alertPopup.message}
              </div>
            </div>
          </div>
        )}
      </div>

      <AppBottomNav activeTab="profil" />
    </div>
  );
};

export const MockHomeScreen: React.FC<{
  userName: string;
  userEmail: string;
  highlightBadge?: boolean;
}> = ({ userName, userEmail, highlightBadge = true }) => {
  const quickMenus = [
    { label: "Produk", icon: <Package size={22} color="#2563EB" />, bg: "#EFF6FF", bd: "#DBEAFE" },
    { label: "Pelanggan", icon: <Users size={22} color="#059669" />, bg: "#ECFDF5", bd: "#D1FAE5" },
    { label: "Supplier", icon: <Building2 size={22} color="#D97706" />, bg: "#FFFBEB", bd: "#FEF3C7" },
    { label: "Barang Masuk", icon: <Download size={22} color="#0D9488" />, bg: "#F0FDFA", bd: "#CCFBF1" },
    { label: "Barang Keluar", icon: <Share2 size={22} color="#E11D48" />, bg: "#FFF1F2", bd: "#FFE4E6" },
  ];

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#F8FAFC",
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          height: 46,
          background: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
          Beranda
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "#059669",
            background: "#ECFDF5",
            padding: "3px 8px",
            borderRadius: 99,
          }}
        >
          useFocusEffect ✓
        </span>
      </div>

      <div
        style={{
          flex: 1,
          padding: "14px 14px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {/* Welcome Card */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "16px 16px",
            border: highlightBadge ? "2px solid #10B981" : "1px solid #E2E8F0",
            boxShadow: highlightBadge
              ? "0 8px 24px rgba(16, 185, 129, 0.16)"
              : "0 4px 12px rgba(15, 23, 42, 0.05)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              background: "#ECFDF5",
              padding: "4px 10px",
              borderRadius: 99,
              marginBottom: 8,
            }}
          >
            <CheckCircle2 size={13} color="#059669" />
            <span style={{ fontSize: 10.5, fontWeight: 700, color: "#059669" }}>
              Selamat Datang • Auto-Sync
            </span>
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, color: "#0F172A" }}>
            Halo, {userName}!
          </div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "#2563EB",
              marginTop: 2,
            }}
          >
            {userEmail}
          </div>
        </div>

        {/* Menu Cepat Marketplace */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "14px 14px",
            border: "1px solid #E2E8F0",
          }}
        >
          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0F172A" }}>
            Layanan &amp; Menu Utama
          </div>
          <div style={{ fontSize: 11, color: "#64748B", marginBottom: 12 }}>
            Pintasan cepat pengelolaan operasional minimarket
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
            }}
          >
            {quickMenus.map((m) => (
              <div
                key={m.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    background: m.bg,
                    border: `1px solid ${m.bd}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {m.icon}
                </div>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: "#1E293B",
                    textAlign: "center",
                  }}
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AppBottomNav activeTab="home" />
    </div>
  );
};

const AppInputRow: React.FC<{
  label: string;
  value: string;
  placeholder?: string;
  icon: React.ReactNode;
  focused?: boolean;
  rightIcon?: React.ReactNode;
}> = ({ label, value, placeholder, icon, focused = false, rightIcon }) => (
  <div>
    <div
      style={{
        fontSize: 11,
        fontWeight: 700,
        color: "#334155",
        marginBottom: 4,
      }}
    >
      {label}
    </div>
    <div
      style={{
        height: 36,
        borderRadius: 10,
        background: "#F8FAFC",
        border: focused ? "1.5px solid #2563EB" : "1.5px solid #E2E8F0",
        boxShadow: focused ? "0 0 0 3px rgba(37, 99, 235, 0.14)" : "none",
        padding: "0 10px",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {icon}
      <span
        style={{
          flex: 1,
          fontSize: 12,
          fontWeight: 600,
          color: value ? "#0F172A" : "#94A3B8",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        {value || placeholder || ""}
      </span>
      {rightIcon}
    </div>
  </div>
);

const AppBottomNav: React.FC<{ activeTab: "home" | "profil" }> = ({
  activeTab,
}) => {
  const items = [
    { key: "home", label: "Home", icon: Home },
    { key: "produk", label: "Produk", icon: Package },
    { key: "transaksi", label: "Transaksi", icon: Receipt },
    { key: "report", label: "Report", icon: BarChart3 },
    { key: "profil", label: "Profil", icon: User },
  ] as const;

  return (
    <div
      style={{
        height: 54,
        background: "#FFFFFF",
        borderTop: "1px solid #E2E8F0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "0 4px",
        flexShrink: 0,
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = item.key === activeTab;
        const color = active ? "#2563EB" : "#64748B";
        return (
          <div
            key={item.key}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Icon size={17} color={color} />
            <span
              style={{
                fontSize: 9.5,
                fontWeight: active ? 800 : 600,
                color,
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
