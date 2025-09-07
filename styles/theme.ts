export const LightColors = {
	primary: "#4F46E5",
	secondary: "#10B981",
	background: "#F9FAFB",
	surface: "#FFFFFF",
	textHeading: "#111827",
	textBody: "#374151",
	textMuted: "#6B7280",
	border: "#E5E7EB",
	error: "#EF4444",
	success: "#22C55E",
  } as const;
  
  export const DarkColors = {
	primary: "#4F46E5",
	secondary: "#10B981",
	background: "#111827",
	surface: "#1F2937",
	textHeading: "#F9FAFB",
	textBody: "#E5E7EB",
	textMuted: "#9CA3AF",
	border: "#374151",
	error: "#F87171",
	success: "#22C55E",
  } as const;
  
  export const Gradients = {
	lightBackground: ["#F9FAFB", "#FFFFFF"] as [string, string],
	darkBackground: ["#111827", "#1F2937"] as [string, string],
  } as const;
  
  export const Typography = {
	heading: { fontSize: 22, fontWeight: "700" as const },
	subheading: { fontSize: 18, fontWeight: "600" as const },
	body: { fontSize: 16, fontWeight: "400" as const },
	caption: { fontSize: 14, fontWeight: "400" as const },
	button: { fontSize: 16, fontWeight: "600" as const, color: "#FFFFFF" },
  } as const;
  
  export const Spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
  } as const;
  
  export const Radius = {
	sm: 8,
	md: 16,
	lg: 24,
  } as const;
  
  // ✅ Default Colors alias (points to Light theme)
  export const Colors = LightColors;
  