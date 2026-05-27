import React from "react";

export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "content"> {
  /** The content to display inside the tooltip */
  content: React.ReactNode;
  /** Position of the tooltip relative to the trigger */
  position?: "top" | "bottom" | "left" | "right" | "leading" | "trailing";
  /** Size of the tooltip */
  size?: "sm" | "md" | "lg";
  /** Semantic accent color */
  accent?: "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "error";
  /** Visual variant treatment */
  variant?: "default" | "outline";
  /** Whether the tooltip is visible */
  opened?: boolean;
  /** Children element that triggers the tooltip */
  children: React.ReactElement;
}

/**
 * Tooltip Component
 *
 * A brief informative message that appears when a user hovers over, focuses on,
 * or taps an element.
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = "top",
  size = "md",
  accent,
  variant = "default",
  opened = false,
  children,
  className,
  style,
  ...rest
}) => {
  const [isVisible, setIsVisible] = React.useState(opened);
  const tooltipId = React.useId();

  // Sync isVisible state with opened prop updates
  React.useEffect(() => {
    setIsVisible(opened);
  }, [opened]);

  const handleMouseEnter = () => {
    if (!opened) setIsVisible(true);
  };

  const handleMouseLeave = () => {
    if (!opened) setIsVisible(false);
  };

  const handleFocus = () => {
    if (!opened) setIsVisible(true);
  };

  const handleBlur = () => {
    if (!opened) setIsVisible(false);
  };

  // Map backward compatible positions to BEM standard layout modifiers
  const positionClassMap = {
    top: "top",
    bottom: "bottom",
    left: "leading",
    right: "trailing",
    leading: "leading",
    trailing: "trailing",
  };
  const bemPosition = positionClassMap[position] || "top";
  const bemAccent = accent === "error" ? "danger" : accent;

  const rootClasses = [
    "ax-tooltip",
    `ax-tooltip--${bemPosition}`,
    `ax-tooltip--size-${size}`,
    `ax-tooltip--variant-${variant}`,
    bemAccent && `ax-tooltip--accent-${bemAccent}`,
    (isVisible || opened) && "is-opened",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const childrenProps = (children as React.ReactElement<any>).props;
  // Safely clone the trigger element to attach accessibility properties and focus/blur handlers
  const trigger = React.cloneElement(children as React.ReactElement<any>, {
    "aria-describedby": tooltipId,
    onFocus: (e: React.FocusEvent<any>) => {
      handleFocus();
      if (childrenProps.onFocus) {
        childrenProps.onFocus(e);
      }
    },
    onBlur: (e: React.FocusEvent<any>) => {
      handleBlur();
      if (childrenProps.onBlur) {
        childrenProps.onBlur(e);
      }
    },
  });

  return (
    <div
      className="ax-tooltip-wrapper"
      style={{ position: "relative", display: "inline-block", ...style }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {trigger}
      <div
        id={tooltipId}
        className={rootClasses}
        role="tooltip"
        aria-hidden={!isVisible}
        {...rest}
      >
        <div className="ax-tooltip__content">{content}</div>
        <div className="ax-tooltip__arrow" />
      </div>
    </div>
  );
};

export default Tooltip;
