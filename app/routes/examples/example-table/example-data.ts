import type { EnumLabelValueType } from "~/types";

export type ExampleTableDataType = {
    email: string;
    id: number;
    password: string;
    phone: string;
    profile: {
        avatar: string;
        name: string;
    };
    role: string;
    status: EnumLabelValueType;
};

export const SampleUsers: ExampleTableDataType[] = [
    {
        email: "nathan@example.com",
        id: 1,
        password: "asdasdkasijhasbfasjc",
        phone: "0788119090",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=NJ",
            name: "Nathan John",
        },
        role: "administrator",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "emma.smith@example.com",
        id: 2,
        password: "kjhgfdsqwerty12345",
        phone: "0799123456",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=ES",
            name: "Emma Smith",
        },
        role: "user",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "liam.c@example.com",
        id: 3,
        password: "zxcvbnm987654321",
        phone: "0777889900",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=LC",
            name: "Liam Carter",
        },
        role: "moderator",
        status: { badgeType: "danger", label: "inactive", value: 3 },
    },
    {
        email: "olivia.brown@example.com",
        id: 4,
        password: "pqr789stuv456",
        phone: "0788990011",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=OB",
            name: "Olivia Brown",
        },
        role: "user",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "james.w@example.com",
        id: 5,
        password: "lkjhgf0987654321",
        phone: "0799556677",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=JW",
            name: "James Wilson",
        },
        role: "administrator",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "sophia.davis@example.com",
        id: 6,
        password: "mnbvcxz123456789",
        phone: "0777123456",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=SD",
            name: "Sophia Davis",
        },
        role: "user",
        status: { badgeType: "warning", label: "pending", value: 1 },
    },
    {
        email: "ethan.moore@example.com",
        id: 7,
        password: "qwertyuiop987654",
        phone: "0788445566",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=EM",
            name: "Ethan Moore",
        },
        role: "moderator",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "isabella.t@example.com",
        id: 8,
        password: "asdfghjkl456789",
        phone: "0799778899",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=IT",
            name: "Isabella Taylor",
        },
        role: "user",
        status: { badgeType: "danger", label: "inactive", value: 3 },
    },
    {
        email: "mason.lee@example.com",
        id: 9,
        password: "zxcvbnmasdfgh123",
        phone: "0777990011",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=ML",
            name: "Mason Lee",
        },
        role: "administrator",
        status: { badgeType: "success", label: "active", value: 2 },
    },
    {
        email: "ava.j@example.com",
        id: 10,
        password: "poiuytrewq987654",
        phone: "0788667788",
        profile: {
            avatar: "https://api.dicebear.com/9.x/initials/svg?seed=AJ",
            name: "Ava Johnson",
        },
        role: "user",
        status: { badgeType: "success", label: "active", value: 2 },
    },
];
