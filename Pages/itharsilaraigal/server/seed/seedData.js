export const initialDataset = {
  formulas: [
    // --- ANALYSIS ---
    {
      id: "an-1",
      name: "Limit Definition of Function",
      tex: "\\lim_{x \\to a} f(x) = L",
      rendered: "lim (x→a) f(x) = L",
      category: "Analysis",
      significance: "Formal ε-δ foundation defining functional convergence and continuity in analysis.",
      author: "Augustin-Louis Cauchy",
      variables: [
        { symbol: "ε > 0", desc: "Arbitrarily small output tolerance margin" },
        { symbol: "δ > 0", desc: "Corresponding input delta neighborhood around a" },
        { symbol: "L", desc: "Limit value as x approaches a" }
      ]
    },
    {
      id: "an-2",
      name: "Derivative Definition (Difference Quotient)",
      tex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
      rendered: "f'(x) = lim (h→0) [f(x+h) - f(x)] / h",
      category: "Analysis",
      significance: "Defines the instantaneous rate of change and slope of tangent line to a curve.",
      author: "Isaac Newton & Gottfried Leibniz",
      variables: [
        { symbol: "h", desc: "Infinitesimal increment in independent variable x" },
        { symbol: "f'(x)", desc: "First derivative function" }
      ]
    },
    {
      id: "an-3",
      name: "Mean Value Theorem",
      tex: "f'(c) = \\frac{f(b) - f(a)}{b - a}",
      rendered: "f'(c) = [f(b) - f(a)] / (b - a)",
      category: "Analysis",
      significance: "Guarantees a point c in (a,b) where instantaneous rate equals average secant slope.",
      author: "Joseph-Louis Lagrange",
      variables: [
        { symbol: "a, b", desc: "Interval endpoints where f is continuous and differentiable" },
        { symbol: "c", desc: "Interior point in (a,b)" }
      ]
    },
    {
      id: "an-4",
      name: "Taylor Series Expansion",
      tex: "f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x-a)^n",
      rendered: "f(x) = ∑ [fⁿ(a) / n!] (x - a)ⁿ",
      category: "Analysis",
      significance: "Represents smooth functions as infinite polynomial power series near point a.",
      author: "Brook Taylor",
      variables: [
        { symbol: "fⁿ(a)", desc: "nth derivative of f evaluated at center point a" },
        { symbol: "n!", desc: "n factorial" }
      ]
    },
    {
      id: "an-5",
      name: "Maclaurin Series",
      tex: "f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!} x^n",
      rendered: "f(x) = ∑ [fⁿ(0) / n!] xⁿ",
      category: "Analysis",
      significance: "Special case of Taylor series centered at the origin (a = 0).",
      author: "Colin Maclaurin",
      variables: [
        { symbol: "fⁿ(0)", desc: "nth derivative of f evaluated at zero" }
      ]
    },
    {
      id: "an-6",
      name: "L'Hôpital's Rule",
      tex: "\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f'(x)}{g'(x)}",
      rendered: "lim f(x)/g(x) = lim f'(x)/g'(x)",
      category: "Analysis",
      significance: "Evaluates indeterminate forms (0/0 or ∞/∞) using derivative ratios.",
      author: "Guillaume de l'Hôpital",
      variables: [
        { symbol: "f(x), g(x)", desc: "Functions yielding 0/0 or ∞/∞ indeterminate limits" }
      ]
    },
    {
      id: "an-7",
      name: "Cauchy Sequence Condition",
      tex: "|x_m - x_n| < \\varepsilon \\quad \\forall m, n > N",
      rendered: "|xₘ - xₙ| < ε for all m, n > N",
      category: "Analysis",
      significance: "Criterion for sequence elements becoming arbitrarily close to each other in metric spaces.",
      author: "Augustin-Louis Cauchy",
      variables: [
        { symbol: "N", desc: "Threshold index beyond which all terms cluster within ε" }
      ]
    },
    {
      id: "an-8",
      name: "Ratio Test for Convergence",
      tex: "L = \\lim_{n \\to \\infty} \\left| \\frac{a_{n+1}}{a_n} \\right| < 1",
      rendered: "L = lim |aₙ₊₁ / aₙ| < 1",
      category: "Analysis",
      significance: "Determines absolute convergence of an infinite series based on term ratios.",
      author: "Jean le Rond d'Alembert",
      variables: [
        { symbol: "L", desc: "Convergence ratio (L < 1 converges, L > 1 diverges)" }
      ]
    },

    // --- ALGEBRA ---
    {
      id: "alg-1",
      name: "Quadratic Formula",
      tex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      rendered: "x = (-b ± √(b² - 4ac)) / 2a",
      category: "Algebra",
      significance: "Calculates the exact roots of any second-degree polynomial ax² + bx + c = 0.",
      author: "Brahmagupta / Al-Khwarizmi",
      variables: [
        { symbol: "a", desc: "Coefficient of x² (a ≠ 0)" },
        { symbol: "b", desc: "Coefficient of x" },
        { symbol: "c", desc: "Constant term" }
      ]
    },
    {
      id: "alg-2",
      name: "Binomial Theorem",
      tex: "(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^k",
      rendered: "(x + y)ⁿ = ∑ ⁿCₖ xⁿ⁻ᵏ yᵏ",
      category: "Algebra",
      significance: "Expands powers of binomial sums into polynomial coefficient terms.",
      author: "Blaise Pascal & Isaac Newton",
      variables: [
        { symbol: "ⁿCₖ", desc: "Binomial coefficient n! / (k!(n-k)!)" }
      ]
    },
    {
      id: "alg-3",
      name: "Difference of Squares",
      tex: "a^2 - b^2 = (a - b)(a + b)",
      rendered: "a² - b² = (a - b)(a + b)",
      category: "Algebra",
      significance: "Fundamental algebraic factorization identity for quadratic differences.",
      author: "Euclid",
      variables: [
        { symbol: "a, b", desc: "Real or complex algebraic terms" }
      ]
    },
    {
      id: "alg-4",
      name: "Perfect Square Identity",
      tex: "(a \\pm b)^2 = a^2 \\pm 2ab + b^2",
      rendered: "(a ± b)² = a² ± 2ab + b²",
      category: "Algebra",
      significance: "Core polynomial expansion rule used in completing the square.",
      author: "Classical Algebra",
      variables: [
        { symbol: "2ab", desc: "Cross-multiplication product term" }
      ]
    },
    {
      id: "alg-5",
      name: "Factor Theorem",
      tex: "f(c) = 0 \\iff (x - c) \\text{ is a factor of } f(x)",
      rendered: "f(c) = 0 ⇔ (x - c) factors f(x)",
      category: "Algebra",
      significance: "Links polynomial roots directly to linear binominal factor components.",
      author: "René Descartes",
      variables: [
        { symbol: "c", desc: "Polynomial root value" }
      ]
    },
    {
      id: "alg-6",
      name: "Polynomial Remainder Theorem",
      tex: "f(x) = (x - c) q(x) + f(c)",
      rendered: "f(x) = (x - c)q(x) + f(c)",
      category: "Algebra",
      significance: "Evaluating polynomial f(c) yields the remainder of division by (x - c).",
      author: "Étienne Bézout",
      variables: [
        { symbol: "q(x)", desc: "Quotient polynomial" },
        { symbol: "f(c)", desc: "Remainder constant" }
      ]
    },
    {
      id: "alg-7",
      name: "Matrix Multiplication Entry Rule",
      tex: "C_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}",
      rendered: "Cᵢⱼ = ∑ Aᵢₖ · Bₖⱼ",
      category: "Algebra",
      significance: "Defines row-column dot-product composition for linear transformations.",
      author: "Arthur Cayley",
      variables: [
        { symbol: "A, B", desc: "Compatible matrices of size m×n and n×p" },
        { symbol: "Cᵢⱼ", desc: "Element at row i, column j of result matrix C" }
      ]
    },
    {
      id: "alg-8",
      name: "2x2 Matrix Determinant",
      tex: "\\det(A) = ad - bc \\quad \\text{where } A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
      rendered: "det(A) = ad - bc",
      category: "Algebra",
      significance: "Measures matrix invertibility and scaling factor of linear volume transformation.",
      author: "Gottfried Leibniz",
      variables: [
        { symbol: "ad - bc", desc: "Diagonal product minus anti-diagonal product" }
      ]
    },

    // --- GEOMETRY ---
    {
      id: "geo-1",
      name: "Pythagorean Theorem",
      tex: "a^2 + b^2 = c^2",
      rendered: "a² + b² = c²",
      category: "Geometry",
      significance: "Fundamental metric relation among the three sides of a right triangle.",
      author: "Pythagoras of Samos",
      variables: [
        { symbol: "a, b", desc: "Legs perpendicular to each other" },
        { symbol: "c", desc: "Hypotenuse opposite the right angle" }
      ]
    },
    {
      id: "geo-2",
      name: "Area of Circle",
      tex: "A = \\pi r^2",
      rendered: "A = π r²",
      category: "Geometry",
      significance: "Calculates the total two-dimensional space enclosed by a circle.",
      author: "Archimedes of Syracuse",
      variables: [
        { symbol: "r", desc: "Radius from center to circumference" },
        { symbol: "π", desc: "Mathematical constant ≈ 3.14159..." }
      ]
    },
    {
      id: "geo-3",
      name: "Circumference of Circle",
      tex: "C = 2\\pi r = \\pi d",
      rendered: "C = 2 π r = π d",
      category: "Geometry",
      significance: "Linear perimeter distance around a circular boundary.",
      author: "Archimedes",
      variables: [
        { symbol: "d", desc: "Diameter of circle (2r)" }
      ]
    },
    {
      id: "geo-4",
      name: "Heron's Formula",
      tex: "A = \\sqrt{s(s-a)(s-b)(s-c)}, \\quad s = \\frac{a+b+c}{2}",
      rendered: "A = √(s(s-a)(s-b)(s-c))",
      category: "Geometry",
      significance: "Computes triangle area from its three side lengths without knowing angles.",
      author: "Heron of Alexandria",
      variables: [
        { symbol: "s", desc: "Semi-perimeter (a+b+c)/2" },
        { symbol: "a,b,c", desc: "Side lengths of triangle" }
      ]
    },
    {
      id: "geo-5",
      name: "2D Euclidean Distance Formula",
      tex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
      rendered: "d = √((x₂ - x₁)² + (y₂ - y₁)²)",
      category: "Geometry",
      significance: "Calculates straight-line distance between two Cartesian coordinates.",
      author: "Euclid",
      variables: [
        { symbol: "(x₁, y₁), (x₂, y₂)", desc: "Cartesian point coordinates" }
      ]
    },
    {
      id: "geo-6",
      name: "Slope Formula",
      tex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
      rendered: "m = (y₂ - y₁) / (x₂ - x₁)",
      category: "Geometry",
      significance: "Measures steepness and direction of a straight line (rise over run).",
      author: "René Descartes",
      variables: [
        { symbol: "m", desc: "Line inclination slope" }
      ]
    },
    {
      id: "geo-7",
      name: "Volume of Sphere",
      tex: "V = \\frac{4}{3} \\pi r^3",
      rendered: "V = (4/3) π r³",
      category: "Geometry",
      significance: "Enclosed 3D spatial capacity of a perfect sphere.",
      author: "Archimedes",
      variables: [
        { symbol: "r", desc: "Sphere radius" }
      ]
    },
    {
      id: "geo-8",
      name: "Surface Area of Sphere",
      tex: "A = 4 \\pi r^2",
      rendered: "A = 4 π r²",
      category: "Geometry",
      significance: "Total exterior boundary area of a sphere.",
      author: "Archimedes",
      variables: [
        { symbol: "A", desc: "Boundary surface area" }
      ]
    },

    // --- PROBABILITY ---
    {
      id: "pr-1",
      name: "Conditional Probability Formula",
      tex: "P(A|B) = \\frac{P(A \\cap B)}{P(B)}",
      rendered: "P(A|B) = P(A ∩ B) / P(B)",
      category: "Probability",
      significance: "Calculates probability of event A occurring given that event B has occurred.",
      author: "Thomas Bayes",
      variables: [
        { symbol: "P(A ∩ B)", desc: "Joint probability of both A and B" },
        { symbol: "P(B)", desc: "Marginal probability of conditioning event B (P(B) > 0)" }
      ]
    },
    {
      id: "pr-2",
      name: "Bayes' Theorem",
      tex: "P(A|B) = \\frac{P(B|A) P(A)}{P(B)}",
      rendered: "P(A|B) = (P(B|A) · P(A)) / P(B)",
      category: "Probability",
      significance: "Updates prior probability P(A) with evidence P(B|A) to compute posterior probability.",
      author: "Thomas Bayes & Pierre-Simon Laplace",
      variables: [
        { symbol: "P(A|B)", desc: "Posterior probability" },
        { symbol: "P(B|A)", desc: "Likelihood of observation B" },
        { symbol: "P(A)", desc: "Prior belief" }
      ]
    },
    {
      id: "pr-3",
      name: "Expected Value of Random Variable",
      tex: "E[X] = \\sum_{i} x_i P(X = x_i)",
      rendered: "E[X] = ∑ xᵢ · P(X = xᵢ)",
      category: "Probability",
      significance: "Long-run average value of discrete random variable X over repeated trials.",
      author: "Christiaan Huygens",
      variables: [
        { symbol: "xᵢ", desc: "Possible numeric outcome" },
        { symbol: "P(X = xᵢ)", desc: "Probability of outcome xᵢ" }
      ]
    },
    {
      id: "pr-4",
      name: "Variance of Random Variable",
      tex: "\\text{Var}(X) = E[(X - \\mu)^2] = E[X^2] - (E[X])^2",
      rendered: "Var(X) = E[X²] - (E[X])²",
      category: "Probability",
      significance: "Measures squared dispersion of random outcomes around the mean μ.",
      author: "Ronald Fisher",
      variables: [
        { symbol: "μ", desc: "Expected mean E[X]" }
      ]
    },
    {
      id: "pr-5",
      name: "Standard Deviation",
      tex: "\\sigma = \\sqrt{\\text{Var}(X)} = \\sqrt{E[(X - \\mu)^2]}",
      rendered: "σ = √(Var(X))",
      category: "Probability",
      significance: "Standard units measurement of data variability and statistical spread.",
      author: "Karl Pearson",
      variables: [
        { symbol: "σ", desc: "Population standard deviation" }
      ]
    },
    {
      id: "pr-6",
      name: "Binomial Distribution PMF",
      tex: "P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}",
      rendered: "P(X = k) = ⁿC▖ pᵏ (1-p)ⁿ⁻ᵏ",
      category: "Probability",
      significance: "Probability of getting k successes in n independent Bernoulli trials.",
      author: "Jacob Bernoulli",
      variables: [
        { symbol: "p", desc: "Success probability per trial" },
        { symbol: "n", desc: "Total number of trials" }
      ]
    },
    {
      id: "pr-7",
      name: "Permutation Formula",
      tex: "P(n, k) = \\frac{n!}{(n-k)!}",
      rendered: "P(n, k) = n! / (n - k)!",
      category: "Probability",
      significance: "Number of ordered arrangements of selecting k items from n distinct objects.",
      author: "Combinatorics",
      variables: [
        { symbol: "n!", desc: "n factorial product n × (n-1) × ... × 1" }
      ]
    },
    {
      id: "pr-8",
      name: "Combination Formula",
      tex: "C(n, k) = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}",
      rendered: "C(n, k) = n! / (k! (n - k)!)",
      category: "Probability",
      significance: "Number of unordered selections of k items chosen from n distinct objects.",
      author: "Combinatorics",
      variables: [
        { symbol: "k!", desc: "k factorial factor" }
      ]
    },

    // --- CALCULUS ---
    {
      id: "calc-1",
      name: "Derivative Power Rule",
      tex: "\\frac{d}{dx}[x^n] = n x^{n-1}",
      rendered: "d/dx [xⁿ] = n xⁿ⁻¹",
      category: "Calculus",
      significance: "Fundamental rule for differentiating monomial power terms.",
      author: "Isaac Newton",
      variables: [
        { symbol: "n", desc: "Real exponent power" }
      ]
    },
    {
      id: "calc-2",
      name: "Chain Rule for Composite Functions",
      tex: "\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x)",
      rendered: "d/dx [f(g(x))] = f'(g(x)) · g'(x)",
      category: "Calculus",
      significance: "Computes the derivative of nested composite functions.",
      author: "Gottfried Leibniz",
      variables: [
        { symbol: "g(x)", desc: "Inner function" },
        { symbol: "f(u)", desc: "Outer function" }
      ]
    },
    {
      id: "calc-3",
      name: "Product Rule",
      tex: "\\frac{d}{dx}[u \\cdot v] = u' v + u v'",
      rendered: "d/dx [u · v] = u'v + uv'",
      category: "Calculus",
      significance: "Differentiates the product of two differentiable functions u(x) and v(x).",
      author: "Gottfried Leibniz",
      variables: [
        { symbol: "u, v", desc: "Differentiable functions of x" }
      ]
    },
    {
      id: "calc-4",
      name: "Quotient Rule",
      tex: "\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - uv'}{v^2}",
      rendered: "d/dx [u/v] = (u'v - uv') / v²",
      category: "Calculus",
      significance: "Differentiates rational functions and quotients of two functions.",
      author: "Gottfried Leibniz",
      variables: [
        { symbol: "v²", desc: "Denominator squared (v ≠ 0)" }
      ]
    },
    {
      id: "calc-5",
      name: "Integration by Parts",
      tex: "\\int u \\, dv = u v - \\int v \\, du",
      rendered: "∫ u dv = uv - ∫ v du",
      category: "Calculus",
      significance: "Inverse product rule for integrating products of functions.",
      author: "Brook Taylor",
      variables: [
        { symbol: "du, dv", desc: "Differential terms" }
      ]
    },
    {
      id: "calc-6",
      name: "Fundamental Theorem of Calculus",
      tex: "\\int_{a}^{b} f(x) \\, dx = F(b) - F(a)",
      rendered: "∫ₐᵇ f(x) dx = F(b) - F(a)",
      category: "Calculus",
      significance: "Connects definite integration with antiderivative evaluation.",
      author: "Newton & Leibniz",
      variables: [
        { symbol: "F'(x) = f(x)", desc: "F is an antiderivative of f" }
      ]
    },
    {
      id: "calc-7",
      name: "Definite Integral (Riemann Sum Limit)",
      tex: "\\int_{a}^{b} f(x) \\, dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*) \\Delta x",
      rendered: "∫ₐᵇ f(x) dx = lim ∑ f(xᵢ*) Δx",
      category: "Calculus",
      significance: "Measures net signed area under curve f(x) over interval [a,b].",
      author: "Bernhard Riemann",
      variables: [
        { symbol: "Δx", desc: "Subinterval width (b-a)/n" }
      ]
    },
    {
      id: "calc-8",
      name: "Improper Integral Definition",
      tex: "\\int_{a}^{\\infty} f(x) \\, dx = \\lim_{t \\to \\infty} \\int_{a}^{t} f(x) \\, dx",
      rendered: "∫ₐ^∞ f(x) dx = lim (t→∞) ∫ₐᵗ f(x) dx",
      category: "Calculus",
      significance: "Extends integration over unbounded infinite domains.",
      author: "Augustin-Louis Cauchy",
      variables: [
        { symbol: "t", desc: "Upper integration limit approaching infinity" }
      ]
    },

    // --- APPLIED MATH ---
    {
      id: "app-1",
      name: "Linear Programming Objective",
      tex: "\\text{Maximize } z = \\mathbf{c}^T \\mathbf{x} \\quad \\text{s.t. } \\mathbf{A}\\mathbf{x} \\le \\mathbf{b}",
      rendered: "Maximize z = cᵀ x  s.t.  Ax ≤ b",
      category: "Applied Math",
      significance: "Optimizes a linear objective function subject to linear inequality constraints.",
      author: "George Dantzig & Leonid Kantorovich",
      variables: [
        { symbol: "c", desc: "Cost/profit coefficient vector" },
        { symbol: "x", desc: "Decision variable vector" }
      ]
    },
    {
      id: "app-2",
      name: "Simple Interest Formula",
      tex: "I = P \\cdot r \\cdot t",
      rendered: "I = P · r · t",
      category: "Applied Math",
      significance: "Calculates interest earned on principal amount P at fixed rate r over time t.",
      author: "Financial Mathematics",
      variables: [
        { symbol: "P", desc: "Principal investment amount" },
        { symbol: "r", desc: "Annual interest rate decimal" },
        { symbol: "t", desc: "Time period in years" }
      ]
    },
    {
      id: "app-3",
      name: "Compound Interest Formula",
      tex: "A = P \\left(1 + \\frac{r}{n}\\right)^{nt}",
      rendered: "A = P (1 + r/n)ⁿᵗ",
      category: "Applied Math",
      significance: "Computes total accumulated balance with interest compounded n times per year.",
      author: "Jacob Bernoulli",
      variables: [
        { symbol: "n", desc: "Compounding frequency per year" },
        { symbol: "A", desc: "Final accumulated amount" }
      ]
    },
    {
      id: "app-4",
      name: "Exponential Growth Equation",
      tex: "N(t) = N_0 e^{k t}",
      rendered: "N(t) = N₀ eᵏᵗ",
      category: "Applied Math",
      significance: "Models continuous growth in population, finance, and physics.",
      author: "Leonhard Euler",
      variables: [
        { symbol: "N₀", desc: "Initial population/amount at t = 0" },
        { symbol: "k", desc: "Continuous growth rate constant (k > 0)" }
      ]
    },
    {
      id: "app-5",
      name: "Exponential Decay Formula",
      tex: "N(t) = N_0 e^{-\\lambda t}",
      rendered: "N(t) = N₀ e⁻λᵗ",
      category: "Applied Math",
      significance: "Models radioactive half-life decay, signal attenuation, and cooling.",
      author: "Ernest Rutherford",
      variables: [
        { symbol: "λ", desc: "Decay constant parameter (λ > 0)" }
      ]
    },
    {
      id: "app-6",
      name: "Logistic Differential Equation",
      tex: "\\frac{dP}{dt} = r P \\left(1 - \\frac{P}{K}\\right)",
      rendered: "dP/dt = r P (1 - P/K)",
      category: "Applied Math",
      significance: "Models constrained population growth with carrying capacity K.",
      author: "Pierre François Verhulst",
      variables: [
        { symbol: "K", desc: "Environmental carrying capacity limit" },
        { symbol: "r", desc: "Intrinsic growth rate" }
      ]
    },
    {
      id: "app-7",
      name: "Lagrange Multiplier Optimization",
      tex: "\\nabla f(\\mathbf{x}) = \\lambda \\nabla g(\\mathbf{x})",
      rendered: "∇f(x) = λ ∇g(x)",
      category: "Applied Math",
      significance: "Finds local extrema of function f(x) subject to equality constraint g(x) = 0.",
      author: "Joseph-Louis Lagrange",
      variables: [
        { symbol: "λ", desc: "Lagrange multiplier parameter" },
        { symbol: "∇f", desc: "Gradient vector of objective function" }
      ]
    },
    {
      id: "app-8",
      name: "Vector Dot Product & Angle",
      tex: "\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}| |\\mathbf{b}| \\cos\\theta = \\sum_{i=1}^{n} a_i b_i",
      rendered: "a · b = |a||b| cos θ = ∑ aᵢ bᵢ",
      category: "Applied Math",
      significance: "Measures directional alignment, projection, and work done between vectors.",
      author: "Josiah Willard Gibbs",
      variables: [
        { symbol: "θ", desc: "Angle between vector a and vector b" }
      ]
    }
  ],

  quotes: [
    {
      id: "q-1",
      author: "Srinivasa Ramanujan",
      country: "India",
      era: "1887–1920",
      portrait: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Srinivasa_Ramanujan_-_Calculus_Formula.jpg",
      quote: "An equation for me has no meaning unless it expresses a thought of God.",
      bio: "Indian mathematical genius who made extraordinary contributions to mathematical analysis, number theory, infinite series, and continued fractions without formal training."
    },
    {
      id: "q-2",
      author: "Carl Friedrich Gauss",
      country: "Germany",
      era: "1777–1855",
      portrait: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Carl_Friedrich_Gauss.jpg",
      quote: "Mathematics is the queen of the sciences, and number theory is the queen of mathematics.",
      bio: "Known as the Prince of Mathematicians, Gauss made foundational contributions to number theory, statistics, analysis, differential geometry, and magnetism."
    },
    {
      id: "q-3",
      author: "Leonhard Euler",
      country: "Switzerland",
      era: "1707–1783",
      portrait: "https://upload.wikimedia.org/wikipedia/commons/6/60/Leonhard_Euler_2.jpg",
      quote: "For since the fabric of the universe is most perfect, nothing takes place in which some rule of maximum or minimum does not appear.",
      bio: "One of the greatest mathematicians in history, responsible for graph theory, topology, modern mathematical notation (e, i, f(x), ∑, π), and calculus theorems."
    },
    {
      id: "q-4",
      author: "Aryabhata",
      country: "India",
      era: "476–550 CE",
      portrait: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      quote: "By diving deep into the ocean of astronomical calculations, I discovered the jewel of knowledge.",
      bio: "Pioneering Indian mathematician and astronomer who introduced zero, place value system, trigonometric sine approximation, and earth's rotation calculation."
    },
    {
      id: "q-5",
      author: "Ada Lovelace",
      country: "United Kingdom",
      era: "1815–1852",
      portrait: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
      quote: "That brain of mine is something more than merely mortal; as time will show.",
      bio: "First computer programmer in history, who recognized that Charles Babbage's Analytical Engine could process mathematical algorithm symbols beyond mere numbers."
    },
    {
      id: "q-6",
      author: "Alan Turing",
      country: "United Kingdom",
      era: "1912–1954",
      portrait: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_AIL_signed_portrait.jpg",
      quote: "We can only see a short distance ahead, but we can see plenty there that needs to be done.",
      bio: "Father of theoretical computer science and AI, who formalized the Turing Machine, broke Enigma ciphers, and explored mathematical biology."
    }
  ],

  mathematicians: [
    {
      id: "m-1",
      name: "Srinivasa Ramanujan",
      country: "India",
      era: "1887–1920",
      contribution: "Discovered over 3,900 identities, mock theta functions, Ramanujan prime, and partition formulas.",
      portrait: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      famousWork: "Modular Equations & Infinite Series for π"
    },
    {
      id: "m-2",
      name: "Carl Friedrich Gauss",
      country: "Germany",
      era: "1777–1855",
      contribution: "Gaussian Distribution, Prime Number Theorem, Disquisitiones Arithmeticae, Modular Arithmetic.",
      portrait: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      famousWork: "Normal Distribution Curve & Non-Euclidean Geometry"
    },
    {
      id: "m-3",
      name: "Leonhard Euler",
      country: "Switzerland",
      era: "1707–1783",
      contribution: "Euler's Formula, Bridges of Königsberg (Graph Theory), Polyhedral Formula V-E+F=2.",
      portrait: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
      famousWork: "Euler-Lagrange Equation & Mathematical Analysis"
    },
    {
      id: "m-4",
      name: "Euclid of Alexandria",
      country: "Greece",
      era: "300 BCE",
      contribution: "Father of Geometry, author of 'Elements', axiomatic geometric deductive system.",
      portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      famousWork: "Euclidean Geometry & Prime Infinitude Proof"
    },
    {
      id: "m-5",
      name: "Aryabhata",
      country: "India",
      era: "476–550 CE",
      contribution: "Created Aryabhatiya, calculated π to 4 decimal places, introduced zero concept & sine tables.",
      portrait: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      famousWork: "Trigonometric Sine Tables & Planetary Spheres"
    },
    {
      id: "m-6",
      name: "John von Neumann",
      country: "Hungary / USA",
      era: "1903–1957",
      contribution: "Game Theory, Minimax Theorem, Von Neumann Architecture, Quantum Logic foundations.",
      portrait: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
      famousWork: "Theory of Games & Operator Algebras"
    }
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Golden Ratio Spiral (Fibonacci Lattice)",
      category: "Geometry",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1000&q=80",
      desc: "Geometric representation of logarithmic spiral governed by the golden ratio φ ≈ 1.618033988."
    },
    {
      id: "gal-2",
      title: "3D Calabi-Yau Manifold Projection",
      category: "3D Shapes",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
      desc: "Cross-section of a 6-dimensional compact Kähler manifold used in string theory geometry."
    },
    {
      id: "gal-3",
      title: "Multivariable Vector Field Flow Lines",
      category: "Calculus",
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1000&q=80",
      desc: "Visualizing gradient vector fields and curl around critical saddle points."
    },
    {
      id: "gal-4",
      title: "Neural Network Loss Surface Topology",
      category: "AI Learning",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      desc: "High-dimensional non-convex gradient descent trajectory optimization map."
    },
    {
      id: "gal-5",
      title: "Mandelbrot Fractal Border Geometry",
      category: "Graphs",
      image: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&w=1000&q=80",
      desc: "Self-similar boundary of the set of complex numbers under quadratic mapping z ↦ z² + c."
    },
    {
      id: "gal-6",
      title: "Traditional Soroban Abacus Computation",
      category: "Abacus",
      image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=1000&q=80",
      desc: "Historical mechanical base-10 calculation device for high-speed mental arithmetic."
    }
  ],

  stats: {
    students: 125400,
    courses: 84,
    questionsSolved: 1450000,
    facultyMembers: 350,
    certificatesIssued: 98200,
    hoursLearned: 4500000
  },

  testimonials: [
    {
      id: "t-1",
      name: "Sophia Chen",
      role: "MIT Mathematics Undergraduate",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      rating: 5,
      courseCompleted: "Calculus III & Multivariable Calculus",
      feedback: "EquiX changed how I visualize math. The 3D vector surface graphs helped me ace my vector calculus exams effortlessly!"
    },
    {
      id: "t-2",
      name: "Marcus Vance",
      role: "AI Research Engineer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      rating: 5,
      courseCompleted: "Linear Algebra & Quantum State Vectors",
      feedback: "The interactive matrix eigenspace visualizers gave me a deep intuition for singular value decomposition in machine learning."
    },
    {
      id: "t-3",
      name: "Elena Rostova",
      role: "High School Olympiad Competitor",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      rating: 5,
      courseCompleted: "Discrete Mathematics & Graph Theory",
      feedback: "From Euler paths to graph colorings, EquiX's step-by-step gamified proof engine is unmatched!"
    }
  ],

  achievements: {
    profile: {
      name: "Alex Mercer",
      studentId: "EQX-88204-AM",
      grade: "Grade 12 Advanced Math / BS Math Track",
      rank: 4,
      globalRankTotal: 125400,
      streakDays: 42,
      xp: 14850,
      nextLevelXp: 18000,
      level: 14,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80",
      coursesEnrolled: 8,
      coursesCompleted: 6
    },
    stats: {
      coursesCompleted: 6,
      lessonsCompleted: 184,
      exercisesSolved: 1240,
      assignmentsSubmitted: 48,
      certificatesEarned: 6,
      perfectScores: 34,
      learningHours: 196,
      currentStreak: 42,
      longestStreak: 68,
      leaderboardRank: 4
    },
    timeline: [
      {
        id: "tl-1",
        date: "July 24, 2026",
        courseName: "Linear Algebra & Quantum State Vectors",
        score: "99%",
        certificateId: "CERT-LA-2026-881",
        status: "Completed",
        xpEarned: 2500
      },
      {
        id: "tl-2",
        date: "June 12, 2026",
        courseName: "Discrete Mathematics & Graph Theory",
        score: "100%",
        certificateId: "CERT-DM-2026-402",
        status: "Completed",
        xpEarned: 2200
      },
      {
        id: "tl-3",
        date: "May 04, 2026",
        courseName: "Differential Geometry & Curved Manifolds",
        score: "96%",
        certificateId: "CERT-DG-2026-119",
        status: "Completed",
        xpEarned: 3000
      },
      {
        id: "tl-4",
        date: "March 18, 2026",
        courseName: "Probability Foundations & Combinatorics",
        score: "98%",
        certificateId: "CERT-PR-2026-054",
        status: "Completed",
        xpEarned: 1800
      }
    ],
    certificates: [
      {
        id: "cert-1",
        title: "Linear Algebra & Quantum State Vectors",
        date: "July 24, 2026",
        score: "99%",
        hash: "0x8f4a9b...72e1",
        instructor: "Prof. David Hilbert",
        image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "cert-2",
        title: "Discrete Mathematics & Graph Theory",
        date: "June 12, 2026",
        score: "100%",
        hash: "0x3c2e1f...90a4",
        instructor: "Dr. Paul Erdős",
        image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "cert-3",
        title: "Differential Geometry & Curved Manifolds",
        date: "May 04, 2026",
        score: "96%",
        hash: "0x7a1b8c...44f9",
        instructor: "Dr. Emmy Noether",
        image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80"
      }
    ],
    badges: [
      { id: "b-1", title: "Algebra Master", icon: "Sigma", category: "Mastery", desc: "Completed all Advanced Linear Algebra modules with >95% score.", dateEarned: "July 2026", rarity: "Legendary", status: "unlocked" },
      { id: "b-2", title: "Calculus Wizard", icon: "Integral", category: "Mastery", desc: "Solved 300+ multivariable integration problems.", dateEarned: "May 2026", rarity: "Epic", status: "unlocked" },
      { id: "b-3", title: "Geometry Expert", icon: "Compass", category: "Mastery", desc: "Mastered non-Euclidean curvature and differential manifolds.", dateEarned: "May 2026", rarity: "Rare", status: "unlocked" },
      { id: "b-4", title: "30 Day Streak", icon: "Flame", category: "Consistency", desc: "Maintained a continuous daily math practice for 30 days.", dateEarned: "June 2026", rarity: "Epic", status: "unlocked" },
      { id: "b-5", title: "100 Exercises", icon: "CheckCircle", category: "Activity", desc: "Successfully completed 100+ problem sets.", dateEarned: "April 2026", rarity: "Common", status: "unlocked" },
      { id: "b-6", title: "Top Performer", icon: "Trophy", category: "Ranking", desc: "Ranked among the Top 10 global students on EquiX.", dateEarned: "July 2026", rarity: "Legendary", status: "unlocked" },
      { id: "b-7", title: "Perfect Score", icon: "Star", category: "Excellence", desc: "Achieved 100% on 3 consecutive final assessments.", dateEarned: "June 2026", rarity: "Rare", status: "unlocked" },
      { id: "b-8", title: "Problem Solver", icon: "Brain", category: "Activity", desc: "Solved 1,000+ total interactive questions.", dateEarned: "July 2026", rarity: "Epic", status: "unlocked" },
      { id: "b-9", title: "Fast Learner", icon: "Zap", category: "Speed", desc: "Finished a 30-lesson course in under 5 days.", dateEarned: "March 2026", rarity: "Rare", status: "unlocked" },
      { id: "b-10", title: "Critical Thinker", icon: "Lightbulb", category: "Logic", desc: "Completed 50 mathematical logic formal proofs.", dateEarned: "June 2026", rarity: "Rare", status: "unlocked" },
      { id: "b-11", title: "First Course Completed", icon: "Award", category: "Milestone", desc: "Finished your very first course on EquiX platform.", dateEarned: "Jan 2026", rarity: "Common", status: "unlocked" },
      { id: "b-12", title: "Fields Medalist Track", icon: "Crown", category: "Special", desc: "Reach Level 20 & 30,000 XP in Pure Mathematics.", dateEarned: "Locked", rarity: "Mythic", status: "locked" }
    ],
    leaderboard: [
      { rank: 1, name: "Elena Rostova", country: "Estonia", xp: 18450, streak: 94, avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80" },
      { rank: 2, name: "David Kim", country: "South Korea", xp: 17200, streak: 61, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
      { rank: 3, name: "Aarav Sharma", country: "India", xp: 15900, streak: 53, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" },
      { rank: 4, name: "Alex Mercer (You)", country: "USA", xp: 14850, streak: 42, isUser: true, avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80" },
      { rank: 5, name: "Sophia Chen", country: "Canada", xp: 13950, streak: 38, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" }
    ],
    analytics: {
      weeklyHours: [
        { day: "Mon", hours: 2.5, exercises: 18 },
        { day: "Tue", hours: 4.0, exercises: 32 },
        { day: "Wed", hours: 3.2, exercises: 24 },
        { day: "Thu", hours: 5.1, exercises: 41 },
        { day: "Fri", hours: 3.8, exercises: 28 },
        { day: "Sat", hours: 6.0, exercises: 50 },
        { day: "Sun", hours: 4.4, exercises: 35 }
      ],
      topicStrengths: [
        { topic: "Linear Algebra", score: 98 },
        { topic: "Calculus", score: 94 },
        { topic: "Discrete Math", score: 96 },
        { topic: "Differential Geometry", score: 91 },
        { topic: "Probability", score: 84 },
        { topic: "Complex Analysis", score: 79 }
      ]
    },
    goals: [
      { id: "g-1", title: "Complete Complex Analysis & Conformal Mapping", target: "Lesson 30/30", progress: 45, deadline: "Aug 15, 2026" },
      { id: "g-2", title: "Finish 50 Calculus Exercises This Week", target: "38/50 Completed", progress: 76, deadline: "Aug 02, 2026" },
      { id: "g-3", title: "Maintain 50-Day Learning Streak", target: "42/50 Days", progress: 84, deadline: "Aug 08, 2026" },
      { id: "g-4", title: "Reach Top 3 Global Leaderboard Position", target: "14,850 / 16,000 XP", progress: 92, deadline: "Aug 31, 2026" }
    ]
  }
};
