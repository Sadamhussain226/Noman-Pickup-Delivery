export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
  children?: NavItem[];
}

export interface FooterSection {
  title: string;
  items: {
    label: string;
    href: string;
    isExternal?: boolean;
  }[];
}
