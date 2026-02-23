export const categories = [
    { id: 'all', label: 'All Components' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'inputs', label: 'Inputs & Forms' },
    { id: 'display', label: 'Display' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'layout', label: 'Layout' },
    { id: 'animation', label: 'Animations' },
];

export const components = [
    {
        id: 'animated-button',
        name: 'Animated Button',
        category: 'inputs',
        description: 'A beautiful animated button with scale and shadow effects on press.',
        tags: ['button', 'animation', 'interaction'],
        new: true,
        code: `struct AnimatedButton: View {
    let title: String
    let action: () -> Void
    @State private var isPressed = false
    
    var body: some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 16, weight: .semibold))
                .foregroundColor(.white)
                .padding(.horizontal, 28)
                .padding(.vertical, 14)
                .background(
                    LinearGradient(
                        colors: [Color(hex: "4f8ef7"), Color(hex: "a066ff")],
                        startPoint: .leading,
                        endPoint: .trailing
                    )
                )
                .clipShape(RoundedRectangle(cornerRadius: 12))
                .shadow(color: Color(hex: "4f8ef7").opacity(0.4), radius: 12, y: 4)
        }
        .scaleEffect(isPressed ? 0.96 : 1.0)
        .animation(.spring(response: 0.3, dampingFraction: 0.6), value: isPressed)
        .buttonStyle(PlainButtonStyle())
        .simultaneousGesture(
            DragGesture(minimumDistance: 0)
                .onChanged { _ in isPressed = true }
                .onEnded { _ in isPressed = false }
        )
    }
}`,
        preview: 'button',
    },
    {
        id: 'glass-card',
        name: 'Glass Card',
        category: 'display',
        description: 'A frosted glass morphism card with blur effect and subtle border glow.',
        tags: ['card', 'glassmorphism', 'blur'],
        new: true,
        code: `struct GlassCard<Content: View>: View {
    let content: Content
    
    init(@ViewBuilder content: () -> Content) {
        self.content = content()
    }
    
    var body: some View {
        content
            .padding(20)
            .background(
                ZStack {
                    Color.white.opacity(0.08)
                    
                    LinearGradient(
                        colors: [
                            Color.white.opacity(0.12),
                            Color.clear
                        ],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                }
            )
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(Color.white.opacity(0.15), lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: 16))
            .shadow(color: .black.opacity(0.3), radius: 20, y: 8)
    }
}`,
        preview: 'glass-card',
    },
    {
        id: 'floating-nav',
        name: 'Floating Tab Bar',
        category: 'navigation',
        description: 'A floating pill-shaped tab bar with smooth indicator animation.',
        tags: ['navigation', 'tabbar', 'animation'],
        code: `struct FloatingTabBar: View {
    @Binding var selectedTab: Int
    let tabs: [(icon: String, label: String)]
    @Namespace private var ns
    
    var body: some View {
        HStack(spacing: 0) {
            ForEach(tabs.indices, id: \\.self) { i in
                Button(action: { selectedTab = i }) {
                    VStack(spacing: 4) {
                        Image(systemName: tabs[i].icon)
                            .font(.system(size: 18, weight: .semibold))
                        Text(tabs[i].label)
                            .font(.system(size: 10, weight: .medium))
                    }
                    .foregroundColor(selectedTab == i ? .white : .white.opacity(0.45))
                    .padding(.horizontal, 20)
                    .padding(.vertical, 12)
                    .background(
                        Group {
                            if selectedTab == i {
                                Capsule()
                                    .fill(Color(hex: "4f8ef7"))
                                    .matchedGeometryEffect(id: "pill", in: ns)
                            }
                        }
                    )
                }
                .buttonStyle(PlainButtonStyle())
            }
        }
        .padding(6)
        .background(.ultraThinMaterial)
        .clipShape(Capsule())
        .shadow(color: .black.opacity(0.25), radius: 16, y: 8)
        .animation(.spring(response: 0.35, dampingFraction: 0.75), value: selectedTab)
    }
}`,
        preview: 'floating-nav',
    },
    {
        id: 'shimmer-effect',
        name: 'Shimmer Loader',
        category: 'feedback',
        description: 'An animated shimmer loading skeleton for content placeholders.',
        tags: ['loading', 'skeleton', 'animation'],
        code: `struct ShimmerView: View {
    @State private var phase: CGFloat = 0
    
    var body: some View {
        RoundedRectangle(cornerRadius: 8)
            .fill(
                LinearGradient(
                    gradient: Gradient(stops: [
                        .init(color: Color.gray.opacity(0.15), location: phase - 0.3),
                        .init(color: Color.gray.opacity(0.35), location: phase),
                        .init(color: Color.gray.opacity(0.15), location: phase + 0.3)
                    ]),
                    startPoint: .leading,
                    endPoint: .trailing
                )
            )
            .onAppear {
                withAnimation(
                    .linear(duration: 1.5)
                    .repeatForever(autoreverses: false)
                ) {
                    phase = 1.3
                }
            }
    }
}

struct ShimmerCard: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            ShimmerView().frame(height: 20).frame(maxWidth: 200)
            ShimmerView().frame(height: 14)
            ShimmerView().frame(height: 14).frame(maxWidth: .infinity * 0.7)
        }
        .padding(16)
    }
}`,
        preview: 'shimmer',
    },
    {
        id: 'toggle-switch',
        name: 'Custom Toggle',
        category: 'inputs',
        description: 'A beautifully styled custom toggle switch with smooth spring animation.',
        tags: ['toggle', 'switch', 'animation'],
        code: `struct CustomToggle: View {
    @Binding var isOn: Bool
    var tint: Color = Color(hex: "4f8ef7")
    
    var body: some View {
        Button(action: { isOn.toggle() }) {
            ZStack {
                Capsule()
                    .fill(isOn ? tint : Color.gray.opacity(0.3))
                    .frame(width: 52, height: 30)
                    .animation(.spring(response: 0.3), value: isOn)
                
                Circle()
                    .fill(Color.white)
                    .frame(width: 24, height: 24)
                    .shadow(color: .black.opacity(0.2), radius: 4, y: 2)
                    .offset(x: isOn ? 11 : -11)
                    .animation(.spring(response: 0.35, dampingFraction: 0.7), value: isOn)
            }
        }
        .buttonStyle(PlainButtonStyle())
    }
}`,
        preview: 'toggle',
    },
    {
        id: 'gradient-header',
        name: 'Gradient Header',
        category: 'display',
        description: 'A stunning gradient navigation bar with blur background and status bar adaptation.',
        tags: ['navigation', 'header', 'gradient'],
        code: `struct GradientHeader: View {
    let title: String
    var subtitle: String? = nil
    
    var body: some View {
        ZStack {
            LinearGradient(
                colors: [
                    Color(hex: "4f8ef7"),
                    Color(hex: "a066ff")
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea(edges: .top)
            
            VStack(alignment: .leading, spacing: 4) {
                Text(title)
                    .font(.system(size: 28, weight: .bold))
                    .foregroundColor(.white)
                
                if let subtitle = subtitle {
                    Text(subtitle)
                        .font(.system(size: 15))
                        .foregroundColor(.white.opacity(0.75))
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20)
            .padding(.bottom, 16)
        }
        .frame(height: 120)
    }
}`,
        preview: 'gradient-header',
    },
    {
        id: 'search-bar',
        name: 'Animated Search Bar',
        category: 'inputs',
        description: 'An expanding search bar with smooth focus animation and clear button.',
        tags: ['search', 'text field', 'animation'],
        code: `struct AnimatedSearchBar: View {
    @Binding var text: String
    @FocusState private var focused: Bool
    
    var body: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass")
                .foregroundColor(focused ? Color(hex: "4f8ef7") : .gray)
                .animation(.easeInOut(duration: 0.2), value: focused)
            
            TextField("Search components...", text: $text)
                .focused($focused)
                .foregroundColor(.primary)
            
            if !text.isEmpty {
                Button(action: { text = "" }) {
                    Image(systemName: "xmark.circle.fill")
                        .foregroundColor(.gray)
                }
                .transition(.scale.combined(with: .opacity))
            }
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 10)
        .background(Color.gray.opacity(0.12))
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(
                    focused ? Color(hex: "4f8ef7").opacity(0.6) : Color.clear,
                    lineWidth: 1.5
                )
                .animation(.easeInOut(duration: 0.2), value: focused)
        )
        .clipShape(RoundedRectangle(cornerRadius: 12))
    }
}`,
        preview: 'search-bar',
    },
    {
        id: 'bottom-sheet',
        name: 'Bottom Sheet',
        category: 'layout',
        description: 'A smooth draggable bottom sheet with snap points and dimmed backdrop.',
        tags: ['sheet', 'modal', 'gesture'],
        code: `struct BottomSheet<Content: View>: View {
    @Binding var isPresented: Bool
    @ViewBuilder let content: Content
    @State private var offset: CGFloat = 0
    
    var body: some View {
        ZStack(alignment: .bottom) {
            if isPresented {
                Color.black.opacity(0.4)
                    .ignoresSafeArea()
                    .onTapGesture { dismiss() }
                    .transition(.opacity)
                
                VStack(spacing: 0) {
                    // Handle
                    RoundedRectangle(cornerRadius: 2.5)
                        .fill(Color.gray.opacity(0.4))
                        .frame(width: 36, height: 5)
                        .padding(.top, 10)
                        .padding(.bottom, 4)
                    
                    content
                        .padding(.bottom, 34)
                }
                .background(Color(.systemBackground))
                .clipShape(RoundedRectangle(cornerRadius: 20))
                .offset(y: max(0, offset))
                .gesture(
                    DragGesture()
                        .onChanged { offset = $0.translation.height }
                        .onEnded { v in
                            if v.translation.height > 120 { dismiss() }
                            else { withAnimation(.spring()) { offset = 0 } }
                        }
                )
                .transition(.move(edge: .bottom))
            }
        }
        .animation(.spring(response: 0.4, dampingFraction: 0.8), value: isPresented)
        .ignoresSafeArea()
    }
    
    private func dismiss() {
        withAnimation { isPresented = false }
    }
}`,
        preview: 'bottom-sheet',
    },
    {
        id: 'notification-toast',
        name: 'Toast Notification',
        category: 'feedback',
        description: 'An elegant toast notification that slides in from the top with auto-dismiss.',
        tags: ['toast', 'notification', 'alert'],
        new: true,
        code: `struct ToastView: View {
    let message: String
    var type: ToastType = .success
    
    enum ToastType { case success, error, warning, info }
    
    var icon: String {
        switch type {
        case .success: return "checkmark.circle.fill"
        case .error: return "xmark.circle.fill"
        case .warning: return "exclamationmark.triangle.fill"
        case .info: return "info.circle.fill"
        }
    }
    
    var color: Color {
        switch type {
        case .success: return .green
        case .error: return .red
        case .warning: return .orange
        case .info: return Color(hex: "4f8ef7")
        }
    }
    
    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .foregroundColor(color)
                .font(.system(size: 18))
            
            Text(message)
                .font(.system(size: 15, weight: .medium))
                .foregroundColor(.primary)
            
            Spacer()
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .background(.ultraThinMaterial)
        .overlay(
            RoundedRectangle(cornerRadius: 14)
                .stroke(color.opacity(0.3), lineWidth: 1)
        )
        .clipShape(RoundedRectangle(cornerRadius: 14))
        .shadow(color: .black.opacity(0.15), radius: 12, y: 4)
    }
}`,
        preview: 'toast',
    },
    {
        id: 'avatar-stack',
        name: 'Avatar Stack',
        category: 'display',
        description: 'An overlapping avatar group with count indicator and animation on hover.',
        tags: ['avatar', 'profile', 'group'],
        code: `struct AvatarStack: View {
    let images: [String] // SF Symbol names for demo
    var max: Int = 4
    var size: CGFloat = 36
    var overlap: CGFloat = 12
    
    var body: some View {
        HStack(spacing: -(size - overlap)) {
            ForEach(Array(images.prefix(max).enumerated()), id: \\.offset) { i, img in
                ZStack {
                    Circle()
                        .fill(Color(hue: Double(i) / Double(max), saturation: 0.7, brightness: 0.9))
                    Image(systemName: img)
                        .foregroundColor(.white)
                        .font(.system(size: size * 0.38))
                }
                .frame(width: size, height: size)
                .overlay(Circle().stroke(Color(.systemBackground), lineWidth: 2))
                .zIndex(Double(images.count - i))
            }
            
            if images.count > max {
                ZStack {
                    Circle().fill(Color.gray.opacity(0.2))
                    Text("+\\(images.count - max)")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(.secondary)
                }
                .frame(width: size, height: size)
                .overlay(Circle().stroke(Color(.systemBackground), lineWidth: 2))
            }
        }
    }
}`,
        preview: 'avatar',
    },
    {
        id: 'progress-ring',
        name: 'Progress Ring',
        category: 'feedback',
        description: 'A circular progress indicator with gradient stroke and animated fill.',
        tags: ['progress', 'circle', 'animation'],
        new: true,
        code: `struct ProgressRing: View {
    var progress: Double // 0.0 - 1.0
    var lineWidth: CGFloat = 12
    var size: CGFloat = 80
    var gradient = Gradient(colors: [Color(hex: "4f8ef7"), Color(hex: "a066ff")])
    
    @State private var animatedProgress: Double = 0
    
    var body: some View {
        ZStack {
            Circle()
                .stroke(Color.gray.opacity(0.15), lineWidth: lineWidth)
            
            Circle()
                .trim(from: 0, to: animatedProgress)
                .stroke(
                    AngularGradient(
                        gradient: gradient,
                        center: .center,
                        startAngle: .degrees(-90),
                        endAngle: .degrees(270)
                    ),
                    style: StrokeStyle(lineWidth: lineWidth, lineCap: .round)
                )
                .rotationEffect(.degrees(-90))
                .animation(.spring(response: 0.8, dampingFraction: 0.7), value: animatedProgress)
            
            VStack(spacing: 2) {
                Text("\\(Int(progress * 100))%")
                    .font(.system(size: size * 0.2, weight: .bold, design: .rounded))
                Text("done")
                    .font(.system(size: size * 0.13))
                    .foregroundColor(.secondary)
            }
        }
        .frame(width: size, height: size)
        .onAppear { animatedProgress = progress }
        .onChange(of: progress) { animatedProgress = $0 }
    }
}`,
        preview: 'progress-ring',
    },
    {
        id: 'card-carousel',
        name: 'Card Carousel',
        category: 'layout',
        description: 'A horizontal scrolling card carousel with snap behaviour and parallax effect.',
        tags: ['carousel', 'scroll', 'parallax'],
        code: `struct CardCarousel<T: Identifiable, Content: View>: View {
    let items: [T]
    let content: (T) -> Content
    @State private var selected: T.ID?
    
    init(_ items: [T], @ViewBuilder content: @escaping (T) -> Content) {
        self.items = items
        self.content = content
    }
    
    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            LazyHStack(spacing: 16) {
                ForEach(items) { item in
                    content(item)
                        .containerRelativeFrame(.horizontal, count: 4, span: 3, spacing: 16)
                        .scrollTransition { view, phase in
                            view
                                .opacity(phase.isIdentity ? 1 : 0.5)
                                .scaleEffect(y: phase.isIdentity ? 1 : 0.9)
                        }
                }
            }
            .scrollTargetLayout()
            .padding(.horizontal, 20)
        }
        .scrollTargetBehavior(.viewAligned)
    }
}`,
        preview: 'carousel',
    },
    {
        id: 'login-form',
        name: 'Login Form',
        category: 'layout',
        description: 'A sleek, Apple-style login form with smooth focus transitions and glassmorphic inputs.',
        tags: ['form', 'login', 'authentication', 'glass'],
        new: true,
        code: `struct LoginForm: View {
    @State private var email = ""
    @State private var password = ""
    @FocusState private var focusedField: Field?
    
    enum Field { case email, password }
    
    var body: some View {
        VStack(spacing: 24) {
            VStack(alignment: .leading, spacing: 8) {
                Text("Welcome Back")
                    .font(.system(size: 28, weight: .bold))
                Text("Sign in to continue")
                    .foregroundColor(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.bottom, 8)
            
            VStack(spacing: 16) {
                // Email Field
                HStack {
                    Image(systemName: "envelope.fill")
                        .foregroundColor(focusedField == .email ? Color(hex: "4f8ef7") : .gray)
                        .frame(width: 24)
                    TextField("Email Address", text: $email)
                        .focused($focusedField, equals: .email)
                        .keyboardType(.emailAddress)
                        .textInputAutocapitalization(.never)
                }
                .padding()
                .background(Color(.systemGray6))
                .cornerRadius(12)
                .overlay(
                    RoundedRectangle(cornerRadius: 12)
                        .stroke(focusedField == .email ? Color(hex: "4f8ef7") : Color.clear, lineWidth: 2)
                )
                
                // Password Field
                HStack {
                    Image(systemName: "lock.fill")
                        .foregroundColor(focusedField == .password ? Color(hex: "4f8ef7") : .gray)
                        .frame(width: 24)
                    SecureField("Password", text: $password)
                        .focused($focusedField, equals: .password)
                }
                .padding()
                .background(Color(.systemGray6))
                .cornerRadius(12)
                .overlay(
                    RoundedRectangle(cornerRadius: 12)
                        .stroke(focusedField == .password ? Color(hex: "4f8ef7") : Color.clear, lineWidth: 2)
                )
            }
            
            Button("Sign In") {
                // Action
            }
            .font(.system(size: 17, weight: .semibold))
            .foregroundColor(.white)
            .frame(maxWidth: .infinity)
            .padding()
            .background(Color(hex: "4f8ef7"))
            .cornerRadius(12)
            .shadow(color: Color(hex: "4f8ef7").opacity(0.3), radius: 8, y: 4)
            .padding(.top, 8)
            
            Button("Forgot Password?") {
                // Action
            }
            .font(.system(size: 14, weight: .medium))
            .foregroundColor(Color(hex: "4f8ef7"))
        }
        .padding(32)
        .background(Color(.systemBackground))
        .cornerRadius(24)
        .shadow(color: .black.opacity(0.08), radius: 24, y: 12)
    }
}`,
        preview: 'login-form',
    },
    {
        id: 'signup-form',
        name: 'Signup Form',
        category: 'layout',
        description: 'An elegant registration form with progress-style steps and premium styling.',
        tags: ['form', 'signup', 'authentication', 'registration'],
        new: true,
        code: `struct SignupForm: View {
    @State private var name = ""
    @State private var email = ""
    @State private var password = ""
    @State private var isAgreed = false
    
    var body: some View {
        VStack(spacing: 24) {
            VStack(alignment: .leading, spacing: 8) {
                Text("Create Account")
                    .font(.system(size: 28, weight: .bold))
                Text("Join us to get started")
                    .foregroundColor(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            
            VStack(spacing: 16) {
                TextField("Full Name", text: $name)
                    .padding()
                    .background(Color(.systemGray6))
                    .cornerRadius(12)
                
                TextField("Email Address", text: $email)
                    .keyboardType(.emailAddress)
                    .textInputAutocapitalization(.never)
                    .padding()
                    .background(Color(.systemGray6))
                    .cornerRadius(12)
                
                SecureField("Password", text: $password)
                    .padding()
                    .background(Color(.systemGray6))
                    .cornerRadius(12)
            }
            
            Toggle(isOn: $isAgreed) {
                Text("I agree to the Terms & Conditions")
                    .font(.system(size: 14))
                    .foregroundColor(.secondary)
            }
            .toggleStyle(SwitchToggleStyle(tint: Color(hex: "4f8ef7")))
            
            Button("Create Account") {
                // Action
            }
            .font(.system(size: 17, weight: .semibold))
            .foregroundColor(.white)
            .frame(maxWidth: .infinity)
            .padding()
            .background(LinearGradient(colors: [Color(hex: "4f8ef7"), Color(hex: "a066ff")], startPoint: .leading, endPoint: .trailing))
            .cornerRadius(12)
            .shadow(color: Color(hex: "4f8ef7").opacity(0.3), radius: 8, y: 4)
            .opacity(isAgreed ? 1.0 : 0.6)
            .disabled(!isAgreed)
        }
        .padding(32)
        .background(Color(.systemBackground))
        .cornerRadius(24)
        .shadow(color: .black.opacity(0.08), radius: 24, y: 12)
    }
}`,
        preview: 'signup-form',
    },
];
