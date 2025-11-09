type NavItem = {
  id?: string;
  title: string;
  href?: string;
  route?: string;
  icon?: string;
  svgIcon?: string;
  className?: string;
  customClass?: string;
  badge?: {
    label: string;
    class: string;
  };
  navId?: string;
  parent?: boolean;
  separation?: boolean;
  permissions?: string[];
  onClickFunc?: string;
  insertInto?: string;

  items?: NavItem[];
  showBookmark?: boolean;
};

export type { NavItem };