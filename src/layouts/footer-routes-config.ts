import {
  CollectionIcon,
  TasksIcon,
  EarnIcon,
  FriendsIcon,
  StatusIcon,
} from "../components/icons";

export const routes = [
  {
    id: 1,
    component: CollectionIcon,
    label: "Collection",
    routeName: "collection",
  },
  {
    id: 2,
    component: TasksIcon,
    label: "Tasks",
    routeName: "tasks",
  },
  {
    id: 3,
    component: EarnIcon,
    label: "Earn",
    routeName: "earn",
  },
  {
    id: 4,
    component: FriendsIcon,
    label: "Friends",
    routeName: "friends",
  },
  {
    id: 5,
    component: StatusIcon,
    label: "Status",
    routeName: "status",
  },
];
