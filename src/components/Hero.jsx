export function Hero() {
  return (
    <div className="text-center py-16 px-6">
      <h1 className="mb-4 font-medium">The Fundamentals of Figma</h1>
      <p className="text-label-tertiary max-w-lg mx-auto mb-8 leading-none">
        This website aims to teach you core principles in Figma including
        layout, components, variables, constraints, and so on. Everything we
        will create will be handle in the Design environment.
      </p>
      <span className="inline-flex items-center gap-2 text-label-primary font-medium bg-fill-step px-4 py-3 rounded-xl">
        <img
          src="/src/assets/icons/Button_Design_Env.svg"
          alt="Design"
          className="w-6 h-6"
        />
        <p>with Figma Design</p>
      </span>
    </div>
  );
}
