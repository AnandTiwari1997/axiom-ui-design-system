import React from 'react';
import { Icon, IconProps } from './Icon';

/**
 * Dedicated Icon Components (@axiom-ui/icons-react)
 * GENERATED CODE - DO NOT EDIT MANUALLY
 */

export interface AxiomIconProps extends IconProps {
  variant?: 'default' | 'outline';
}

export const ActionIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.16-.28L11.5 2h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 15.55 11 21 11 21z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>
    )}
  </Icon>
);

export const AddIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>
    )}
  </Icon>
);

export const AlertsIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></>
    ) : (
      <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>
    )}
  </Icon>
);

export const Alternate_emailIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10z"/></>
    ) : (
      <><circle cx="12" cy="12" r="4"/>
  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></>
    )}
  </Icon>
);

export const AttachmentIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.31 2.69 6 6 6s6-2.69 6-6V6h-1.5z"/></>
    ) : (
      <><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></>
    )}
  </Icon>
);

export const BackIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><path d="M19 12H5M12 19l-7-7 7-7"/></>
    )}
  </Icon>
);

export const BagIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 8h-3V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/></>
    ) : (
      <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></>
    )}
  </Icon>
);

export const BatteryIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></>
    ) : (
      <><rect x="6" y="7" width="12" height="14" rx="2"/>
  <line x1="9" y1="3" x2="15" y2="3"/></>
    )}
  </Icon>
);

export const BlockIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM4 12c0-4.42 3.58-8 8-8 1.85 0 3.55.63 4.9 1.69L5.69 16.9C4.63 15.55 4 13.85 4 12zm8 8c-1.85 0-3.55-.63-4.9-1.69L18.31 7.1c1.06 1.35 1.69 3.05 1.69 4.9 0 4.42-3.58 8-8 8z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/>
  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></>
    )}
  </Icon>
);

export const CallIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1.01-.36-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19c-.54 0-1 .45-1 .99 0 9.39 7.61 17 17 17 .54 0 .99-.45.99-.99v-3.52c0-.55-.45-.99-.99-.99z"/></>
    ) : (
      <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></>
    )}
  </Icon>
);

export const CampaignIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4.3.96.01.96-.5V4.5c0-.51-.56-.8-1-.5-1 .73-2.25 1.68-3.16 2.36V17.61zM13 18l-1-5H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h8l1 5v8z"/></>
    ) : (
      <><path d="M11 5L6 9H2v6h4l5 4V5z"/>
  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></>
    )}
  </Icon>
);

export const ChatIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></>
    ) : (
      <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>
    )}
  </Icon>
);

export const CloseIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></>
    ) : (
      <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
    )}
  </Icon>
);

export const CommentIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></>
    ) : (
      <><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></>
    )}
  </Icon>
);

export const ConfirmIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><polyline points="20 6 9 17 4 12"/></>
    )}
  </Icon>
);

export const ContactsIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 0H4v2h16V0zM4 24h16v-2H4v2zM20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8 2.75c1.24 0 2.25 1.01 2.25 2.25s-1.01 2.25-2.25 2.25S9.75 10.24 9.75 9s1.01-2.25 2.25-2.25zM17 17H7v-1.5c0-1.67 3.33-2.5 5-2.5s5 .83 5 2.5V17z"/></>
    ) : (
      <><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/>
  <path d="M16 11c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4z"/>
  <path d="M17 19c0-1.66-2.24-3-5-3s-5 1.34-5 3"/></>
    )}
  </Icon>
);

export const Content_copyIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></>
    ) : (
      <><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>
    )}
  </Icon>
);

export const Content_pasteIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 2h-4.18C14.4.84 13.3 0 12 0c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm7 18H5V4h2v3h10V4h2v16z"/></>
    ) : (
      <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
  <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></>
    )}
  </Icon>
);

export const DeleteIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>
    )}
  </Icon>
);

export const DialpadIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 19c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM6 1c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12-12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM12 1c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></>
    ) : (
      <><circle cx="12" cy="12" r="1"/>
  <circle cx="12" cy="5" r="1"/>
  <circle cx="12" cy="19" r="1"/>
  <circle cx="5" cy="12" r="1"/>
  <circle cx="5" cy="5" r="1"/>
  <circle cx="5" cy="19" r="1"/>
  <circle cx="19" cy="12" r="1"/>
  <circle cx="19" cy="5" r="1"/>
  <circle cx="19" cy="19" r="1"/></>
    )}
  </Icon>
);

export const DnsIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 13H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zM7 19c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM20 3H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></>
    ) : (
      <><rect x="2" y="3" width="20" height="8" rx="2" ry="2"/>
  <rect x="2" y="13" width="20" height="8" rx="2" ry="2"/>
  <line x1="6" y1="7" x2="6" y2="7"/>
  <line x1="6" y1="17" x2="6" y2="17"/></>
    )}
  </Icon>
);

export const DownloadIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></>
    ) : (
      <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>
    )}
  </Icon>
);

export const EditIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></>
    ) : (
      <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>
    )}
  </Icon>
);

export const ErrorIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>
    )}
  </Icon>
);

export const ExternalIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7z M14 3l2.29 2.29-4.88 4.88 1.42 1.42 4.88-4.88L21 9V3h-7z"/></>
    ) : (
      <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>
    )}
  </Icon>
);

export const FeaturedIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></>
    ) : (
      <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>
    )}
  </Icon>
);

export const FilterIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></>
    ) : (
      <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>
    )}
  </Icon>
);

export const ForumIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></>
    ) : (
      <><path d="M17 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10l4-4h9a2 2 0 0 0 2-2z"/>
  <path d="M21 15v4l-4-4h-2"/></>
    )}
  </Icon>
);

export const ForwardIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><path d="M5 12h14M12 5l7 7-7 7"/></>
    )}
  </Icon>
);

export const GridIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /></>
    ) : (
      <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>
    )}
  </Icon>
);

export const GroupIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><circle cx="9" cy="8" r="4" />
  <path d="M9 13c-4.42 0-8 2.58-8 6v2h14v-2c0-3.42-3.58-6-6-6z" />
  <circle cx="17" cy="10" r="3" />
  <path d="M17 14c-3.31 0-6 1.69-6 4v3h10v-3c0-2.31-2.69-4-4-4z" /></>
    ) : (
      <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
  <circle cx="9" cy="7" r="4"/>
  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
  <path d="M16 3.13a4 4 0 0 1 0 7.75"/></>
    )}
  </Icon>
);

export const HeartIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke-linejoin="round" stroke-linecap="round"/></>
    ) : (
      <><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></>
    )}
  </Icon>
);

export const HelpIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>
    )}
  </Icon>
);

export const HomeIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2L2 10v12h20V10L12 2zm0 18h-4v-6h8v6h-4z"/></>
    ) : (
      <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>
    )}
  </Icon>
);

export const InfoIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>
    )}
  </Icon>
);

export const KeyIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12.65 10C11.83 7.67 9.61 6 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c2.61 0 4.83-1.67 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></>
    ) : (
      <><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></>
    )}
  </Icon>
);

export const LaptopIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4z"/></>
    ) : (
      <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/></>
    )}
  </Icon>
);

export const LayersIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M11.99 18.54l-7.37-5.73L3 14.07l8.99 7 8.99-7-1.62-1.26-7.37 5.73zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"/></>
    ) : (
      <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>
    )}
  </Icon>
);

export const LinkIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></>
    ) : (
      <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></>
    )}
  </Icon>
);

export const LocationIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></>
    ) : (
      <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>
    )}
  </Icon>
);

export const LockIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></>
    ) : (
      <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>
    )}
  </Icon>
);

export const LoginIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z"/></>
    ) : (
      <><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
  <polyline points="10 17 15 12 10 7"/>
  <line x1="15" y1="12" x2="3" y2="12"/></>
    )}
  </Icon>
);

export const LogoutIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></>
    ) : (
      <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
  <polyline points="16 17 21 12 16 7"/>
  <line x1="21" y1="12" x2="9" y2="12"/></>
    )}
  </Icon>
);

export const MailIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></>
    ) : (
      <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
  <polyline points="22,6 12,13 2,6"/></>
    )}
  </Icon>
);

export const MapIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/></>
    ) : (
      <><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></>
    )}
  </Icon>
);

export const MemoryIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M15 9H9v6h6V9zm6 2V9h-2V7c0-1.1-.9-2-2-2h-2V3h-2v2h-2V3H9v2H7c-1.1 0-2 .9-2 2v2H3v2h2v2H3v2h2v2c0 1.1.9 2 2 2h2v2h2v-2h2v2h2v-2h2c1.1 0 2-.9 2-2v-2h2v-2h-2v-2h2z"/></>
    ) : (
      <><rect x="4" y="4" width="16" height="16" rx="2"/>
  <rect x="9" y="9" width="6" height="6"/>
  <line x1="9" y1="1" x2="9" y2="4"/>
  <line x1="15" y1="1" x2="15" y2="4"/>
  <line x1="9" y1="20" x2="9" y2="23"/>
  <line x1="15" y1="20" x2="15" y2="23"/>
  <line x1="20" y1="9" x2="23" y2="9"/>
  <line x1="20" y1="15" x2="23" y2="15"/>
  <line x1="1" y1="9" x2="4" y2="9"/>
  <line x1="1" y1="15" x2="4" y2="15"/></>
    )}
  </Icon>
);

export const MenuIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M2 4h20v2H2V4zm0 7h20v2H2v-2zm0 7h20v2H2v-2z"/></>
    ) : (
      <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>
    )}
  </Icon>
);

export const MoreIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></>
    ) : (
      <><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></>
    )}
  </Icon>
);

export const NetworkIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M2 22h20V2L2 22z"/></>
    ) : (
      <><path d="M5 12.55a11 11 0 0 1 14.08 0"/>
  <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
  <path d="M8.59 16.11a6 6 0 0 1 6.82 0"/>
  <line x1="12" y1="20" x2="12" y2="20"/></>
    )}
  </Icon>
);

export const PendingIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 11H7v-2h4V7h2v6z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>
    )}
  </Icon>
);

export const PersonIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><circle cx="12" cy="7" r="4" />
  <path d="M12 13c-4.42 0-8 2.58-8 6v3h16v-3c0-3.42-3.58-6-8-6z" /></>
    ) : (
      <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
  <circle cx="12" cy="7" r="4"/></>
    )}
  </Icon>
);

export const PlusIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></>
    ) : (
      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>
    )}
  </Icon>
);

export const PowerIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M13 3h-2v10h2V3zm4.83 2.17l-1.42 1.42C17.99 7.86 19 9.81 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.19 1.01-4.14 2.58-5.42L6.17 5.17C4.23 6.82 3 9.26 3 12c0 4.97 4.03 9 9 9s9-4.03 9-9c0-2.74-1.23-5.18-3.17-6.83z"/></>
    ) : (
      <><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/>
  <line x1="12" y1="2" x2="12" y2="12"/></>
    )}
  </Icon>
);

export const PrintIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></>
    ) : (
      <><polyline points="6 9 6 2 18 2 18 9"/>
  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
  <rect x="6" y="14" width="12" height="8"/></>
    )}
  </Icon>
);

export const PublicIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></>
    ) : (
      <><circle cx="12" cy="12" r="10"/>
  <line x1="2" y1="12" x2="22" y2="12"/>
  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>
    )}
  </Icon>
);

export const RedoIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z"/></>
    ) : (
      <><polyline points="23 4 23 10 17 10"/>
  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>
    )}
  </Icon>
);

export const RefreshIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></>
    ) : (
      <><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>
    )}
  </Icon>
);

export const ReplyIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></>
    ) : (
      <><polyline points="9 17 4 12 9 7"/>
  <path d="M20 18v-2a4 4 0 0 0-4-4H4"/></>
    )}
  </Icon>
);

export const SaveIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M17 3H3v18h18V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></>
    ) : (
      <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
  <polyline points="17 21 17 13 7 13 7 21"/>
  <polyline points="7 3 7 8 15 8"/></>
    )}
  </Icon>
);

export const SearchIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z" /></>
    ) : (
      <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>
    )}
  </Icon>
);

export const SecureIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zM12 12h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></>
    ) : (
      <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>
    )}
  </Icon>
);

export const SendIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></>
    ) : (
      <><line x1="22" y1="2" x2="11" y2="13"/>
  <polygon points="22 2 15 22 11 13 2 9 22 2"/></>
    )}
  </Icon>
);

export const SettingsIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58z" /></>
    ) : (
      <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></>
    )}
  </Icon>
);

export const ShareIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/></>
    ) : (
      <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>
    )}
  </Icon>
);

export const StorageIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M2 20h20v-4H2v4zm2-3h2v2H4v-2zM2 4v4h20V4H2zm4 3H4V5h2v2zm-4 7h20v-4H2v4zm2-3h2v2H4v-2z"/></>
    ) : (
      <><ellipse cx="12" cy="5" rx="9" ry="3"/>
  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>
    )}
  </Icon>
);

export const SuccessIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></>
    ) : (
      <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>
    )}
  </Icon>
);

export const Support_agentIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 2c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h4v1h-7v2h6c1.66 0 3-1.34 3-3V11c0-4.97-4.03-9-9-9z"/></>
    ) : (
      <><path d="M12 2a9 9 0 0 0-9 9v7a3 3 0 0 0 3 3h3v-8H5v-2a7 7 0 0 1 7-7 7 7 0 0 1 7 7v2h-4v8h4v1a3 3 0 0 1-3 3h-2"/>
  <path d="M16 11a1 1 0 0 1 1 1"/></>
    )}
  </Icon>
);

export const SyncIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/></>
    ) : (
      <><path d="M23 4v6h-6"/>
  <path d="M1 20v-6h6"/>
  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></>
    )}
  </Icon>
);

export const TerminalIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 17H4v-2h4v2zm5-10H4v2h9V7zm7 10h-9v-2h9v2zm0-5H4v-2h16v2z"/></>
    ) : (
      <><polyline points="4 17 10 11 4 5"/>
  <line x1="12" y1="19" x2="20" y2="19"/></>
    )}
  </Icon>
);

export const Thumb_downIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V4c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"/></>
    ) : (
      <><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/></>
    )}
  </Icon>
);

export const Thumb_upIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></>
    ) : (
      <><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></>
    )}
  </Icon>
);

export const ToolsIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.5 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></>
    ) : (
      <><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></>
    )}
  </Icon>
);

export const TrashIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></>
    ) : (
      <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></>
    )}
  </Icon>
);

export const UndoIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></>
    ) : (
      <><polyline points="1 4 1 10 7 10"/>
  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></>
    )}
  </Icon>
);

export const UnlockIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z"/></>
    ) : (
      <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></>
    )}
  </Icon>
);

export const UpdateIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M21 10.12h-6.78l2.74-2.82c-2.73-2.7-7.15-2.8-9.88-.1-2.73 2.71-2.73 7.08 0 9.79s7.15 2.71 9.88 0C18.32 15.65 19 14.08 19 12.1h2c0 1.98-.88 4.55-2.64 6.29-3.51 3.48-9.21 3.48-12.72 0-3.5-3.47-3.5-9.11 0-12.58s9.21-3.47 12.72 0L21 3v7.12z"/></>
    ) : (
      <><path d="M21.5 2v6h-6"/>
  <path d="M21.5 8a10 10 0 1 0-3.3 6"/>
  <polyline points="12 6 12 12 16 14"/></>
    )}
  </Icon>
);

export const UploadIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M5 20h14v-2H5v2zm0-10h4v6h6v-6h4l-7-7-7 7z"/></>
    ) : (
      <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>
    )}
  </Icon>
);

export const VerifiedIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></>
    ) : (
      <><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>
    )}
  </Icon>
);

export const VideocamIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></>
    ) : (
      <><polygon points="23 7 16 12 23 17 23 7"/>
  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></>
    )}
  </Icon>
);

export const VisibilityIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></>
    ) : (
      <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
  <circle cx="12" cy="12" r="3"/></>
    )}
  </Icon>
);

export const Visibility_offIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.82l2.93 2.93c1.51-1.39 2.7-3.13 3.43-5.09-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.73 10.03 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27z"/></>
    ) : (
      <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
  <line x1="1" y1="1" x2="23" y2="23"/></>
    )}
  </Icon>
);

export const VoicemailIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M18.5 13c-2.4 0-4.5 1.5-5.3 3.6-.9-.3-1.4-.4-1.2-.4s-.7.1-1.2.4c-.8-2.1-2.9-3.6-5.3-3.6-3 0-5.5 2.5-5.5 5.5s2.5 5.5 5.5 5.5 5.5-2.5 5.5-5.5c0-.1 0-.1 0-.2.6-.4 1.2-.5 1.5-.5s.9.1 1.5.5c0 .1 0 .1 0 .2 0 3 2.5 5.5 5.5 5.5s5.5-2.5 5.5-5.5-2.5-5.5-5.5-5.5z"/></>
    ) : (
      <><circle cx="5.5" cy="11.5" r="4.5"/>
  <circle cx="18.5" cy="11.5" r="4.5"/>
  <line x1="5.5" y1="16" x2="18.5" y2="16"/></>
    )}
  </Icon>
);

export const WarningIcon = ({ variant = 'default', ...props }: AxiomIconProps) => (
  <Icon variant={variant} {...props}>
    {variant === 'default' ? (
      <><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></>
    ) : (
      <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>
    )}
  </Icon>
);

/**
 * NamedIcon Component (@axiom-ui/icons-react)
 * For dynamic runtime lookup.
 */
export const icons = {
  action: ActionIcon,
  add: AddIcon,
  alerts: AlertsIcon,
  alternate_email: Alternate_emailIcon,
  attachment: AttachmentIcon,
  back: BackIcon,
  bag: BagIcon,
  battery: BatteryIcon,
  block: BlockIcon,
  call: CallIcon,
  campaign: CampaignIcon,
  chat: ChatIcon,
  close: CloseIcon,
  comment: CommentIcon,
  confirm: ConfirmIcon,
  contacts: ContactsIcon,
  content_copy: Content_copyIcon,
  content_paste: Content_pasteIcon,
  delete: DeleteIcon,
  dialpad: DialpadIcon,
  dns: DnsIcon,
  download: DownloadIcon,
  edit: EditIcon,
  error: ErrorIcon,
  external: ExternalIcon,
  featured: FeaturedIcon,
  filter: FilterIcon,
  forum: ForumIcon,
  forward: ForwardIcon,
  grid: GridIcon,
  group: GroupIcon,
  heart: HeartIcon,
  help: HelpIcon,
  home: HomeIcon,
  info: InfoIcon,
  key: KeyIcon,
  laptop: LaptopIcon,
  layers: LayersIcon,
  link: LinkIcon,
  location: LocationIcon,
  lock: LockIcon,
  login: LoginIcon,
  logout: LogoutIcon,
  mail: MailIcon,
  map: MapIcon,
  memory: MemoryIcon,
  menu: MenuIcon,
  more: MoreIcon,
  network: NetworkIcon,
  pending: PendingIcon,
  person: PersonIcon,
  plus: PlusIcon,
  power: PowerIcon,
  print: PrintIcon,
  public: PublicIcon,
  redo: RedoIcon,
  refresh: RefreshIcon,
  reply: ReplyIcon,
  save: SaveIcon,
  search: SearchIcon,
  secure: SecureIcon,
  send: SendIcon,
  settings: SettingsIcon,
  share: ShareIcon,
  storage: StorageIcon,
  success: SuccessIcon,
  support_agent: Support_agentIcon,
  sync: SyncIcon,
  terminal: TerminalIcon,
  thumb_down: Thumb_downIcon,
  thumb_up: Thumb_upIcon,
  tools: ToolsIcon,
  trash: TrashIcon,
  undo: UndoIcon,
  unlock: UnlockIcon,
  update: UpdateIcon,
  upload: UploadIcon,
  verified: VerifiedIcon,
  videocam: VideocamIcon,
  visibility: VisibilityIcon,
  visibility_off: Visibility_offIcon,
  voicemail: VoicemailIcon,
  warning: WarningIcon,
} as const;

export type IconName = keyof typeof icons;

interface NamedIconProps extends AxiomIconProps {
  name: IconName;
}

export function NamedIcon({ name, ...props }: NamedIconProps) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return <IconComponent {...props} />;
}
