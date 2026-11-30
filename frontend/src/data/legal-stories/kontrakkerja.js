import kantor from "../../assets/images/legalstories/kontrakkerja/bg.png";
import budi from "../../assets/images/legalstories/kontrakkerja/karakterkontrak.png";
import nanda from "../../assets/images/legalstories/kontrakkerja/siteteh.png";
import kontrak from "../../assets/images/legalstories/kontrakkerja/perjanjiankerja.jpg";
import bingung from "../../assets/images/legalstories/kontrakkerja/tetehbingung.png";
import hilangarah from "../../assets/images/legalstories/kontrakkerja/tetehhilangarah.png";
import struk from "../../assets/images/legalstories/kontrakkerja/struk.png";
import employment from "../../assets/images/legalstories/kontrakkerja/employment.png";
import penjelasan from "../../assets/images/legalstories/kontrakkerja/penjelasan.png";

const kontrakkerja = {
    id: "kontrak-kerja",
    title: "Kontrak Kerja",

    scenes: [
        // SCENE 1
        {
            id: 1,
            name: "Scene 1 - Intro Kontrak Kerja",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-fit",
                objectFit: "object-cover",
                objectPosition: "center 25%",
            },

            character: null,
            dialog: null,
            narration: null,
            fyi: null,
        },

        // SCENE 2
        {
            id: 2,
            name: "Scene 2 - Memeriksa Klausul Kontrak",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: [
                {
                    name: "Budi",
                    image: budi,
                    width: "w-[40%]",
                    position: "absolute bottom-0 left-[5%]",
                    mobileWidth: "max-md:w-[70%]",
                    mobilePosition: "max-md:left-[-5%]",
                },
                {
                    name: "Nanda",
                    image: nanda,
                    width: "w-[35%]",
                    position: "absolute bottom-0 right-[2%]",
                    mobileWidth: "max-md:w-[60%]",
                    mobilePosition: "max-md:right-[-5%]",
                },
            ],

            dialog: [
                {
                    id: 1,
                    text: "Selamat Nanda! Kamu diterima di perusahaan ini dengan gaji Rp.4.500.000 seperti yang tertera di Email.Silahkan dibaca dan ditanda tangani kontrak kerjanya",
                    position: "absolute right-[40%] top-[18%]",
                    width: "w-[34%]",
                    mobileWidth: "max-md:w-[75%]",
                    mobilePosition: "max-md:left-[5%] max-md:right-auto max-md:top-[45%]",
                },
                {
                    id: 2,
                    text: "Baik Pak, akan saya baca dahulu",
                    position: "absolute left-[40%] top-[48%]",
                    width: "w-[34%]",
                    mobileWidth: "max-md:w-[50%]",
                    mobilePosition: "max-md:left-[40%] max-md:top-[60%]",
                },
            ],

            narration: null,
            fyi: null,
        },

        // SCENE 3
        {
            id: 3,
            name: "Scene 3 - Membaca Kontrak",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Kontrak",
                image: kontrak,
                width: "w-[40%]",
                position: "absolute bottom-0 left-[32%]",
                mobileWidth: "max-md:w-[90%]",
                mobilePosition: "max-md:left-[7%]",
            },

            dialog: null,
            narration: null,
            fyi: null,
        },

        // SCENE 4
        {
            id: 4,
            name: "Scene 4 - Nanda Bingung",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Nanda",
                image: bingung,
                width: "w-[40%]",
                position: "absolute bottom-0 left-[0%]",
                mobileWidth: "max-md:w-[80%]",
                mobilePosition: "max-md:left-[-8%]",
            },

            dialog: {
                id: 1,
                text: "Kok gaji yang tertera di lembar kontrak berbeda dengan penawaran? Aku harus apa ya?",
                position: "absolute left-[35%] top-[15%]",
                width: "w-[34%]",
                mobileWidth: "max-md:w-[85%]",
                mobilePosition: "max-md:left-[7%] max-md:top-[35%]",
            },

            narration: null,

            choices: [
                {
                    text: "Meminta penjelasan HRD",
                    nextSceneId: 5,
                },
                {
                    text: "Langsung Mendatangani saja",
                    nextSceneId: 8,
                },
            ],

            choicesPosition:
                "absolute right-[32%] top-[49%] w-[26%] max-md:left-0 max-md:right-0 max-md:mx-auto max-md:top-[45%] max-md:w-[60%]",

            fyi: null,
        },

        // SCENE 5
        {
            id: 5,
            name: "Scene 5A - TTD",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Nanda",
                image: hilangarah,
                width: "w-[30%]",
                position: "absolute bottom-0 left-[8%]",
                mobileWidth: "max-md:w-[80%]",
                mobilePosition: "max-md:left-[-11%]",
            },

            dialog: {
                id: 1,
                text: "Baiklah, langsungku tanda tangani saja berkas ini",
                position: "absolute left-[35%] top-[30%]",
                width: "w-[34%]",
                mobileWidth: "max-md:w-[60%]",
                mobilePosition: "max-md:right-[7%] max-md:top-[40%]",
            },

            narration: null,
            choices: null,
            fyi: null,
        },

        // SCENE 6
        {
            id: 6,
            name: "Scene 6A - Minta Klarifikasi",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: null,

            dialog: {
                id: 1,
                text: "Satu Bulan Berlalu...",
                position: "absolute left-[40%] top-[35%]",
                width: "w-[20%]",
                mobileWidth: "max-md:w-[85%]",
                mobilePosition: "max-md:left-[7%] max-md:top-[35%]",
            },

            narration: null,
            choices: null,
            fyi: null,
        },

        // SCENE 7
        {
            id: 7,
            name: "Scene 7A - Nanda Menerima Gaji",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Nanda",
                image: struk,
                width: "w-[32%]",
                position: "absolute bottom-5 left-[28%]",
                mobileWidth: "max-md:w-[80%]",
                mobilePosition: "max-md:mx-auto max-md:left-0 max-md:right-0 max-md:bottom-0",
            },

            dialog: {
                id: 1,
                text: "Ternyata yang aku terima\n tidak sesuai dengan\n penawaran diawal ya...",
                position: "absolute right-[7%] top-[30%]",
                width: "w-[30%]",
                mobileWidth: "max-md:w-[85%]",
                mobilePosition: "max-md:left-[7%] max-md:right-auto max-md:top-[26%]",
            },

            narration: null,
            choices: null,
            fyi: null,

            nextSceneId: 11,
        },

        // SCENE 8
        {
            id: 8,
            name: "Scene 5B - Klarifikasi",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Nanda",
                image: bingung,
                width: "w-[40%]",
                position: "absolute bottom-0 left-[6%]",
                mobileWidth: "max-md:w-[55%]",
                mobilePosition: "max-md:left-[-8%]",
            },

            dialog: {
                id: 1,
                text: "Gaji yang tertera dikontrak Rp.3.500.000,\n sedangkan sesuai diskusi saya dijanjikan\n mendapat gaji Rp.4.500.000. Apa bisa \ndijelaskan?",
                position: "absolute left-[38%] top-[28%]",
                width: "w-[32%]",
                mobileWidth: "max-md:w-[90%]",
                mobilePosition: "max-md:left-[5%] max-md:top-[8%]",
            },

            narration: null,
            choices: null,
            fyi: null,
        },

        // SCENE 9
        {
            id: 9,
            name: "Scene 6B - Klarifikasi",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: [
                {
                    name: "HRD",
                    image: budi,
                    width: "w-[45%]",
                    position: "absolute bottom-0 left-[4%]",
                    mobileWidth: "max-md:w-[48%]",
                    mobilePosition: "max-md:left-[-5%]",
                },
                {
                    name: "Nanda",
                    image: bingung,
                    width: "w-[40%]",
                    position: "absolute bottom-0 right-[-2%]",
                    mobileWidth: "max-md:w-[48%]",
                    mobilePosition: "max-md:right-[-8%]",
                },
            ],

            dialog: [
                {
                    id: 1,
                    text: "Oh, mengenai perbedaan nominal gaji\n tersebut, angka Rp.3.500.000 yang\n tercantuk dalam kontrak merupakan\n nominal awal yang digunakan perusahaan",
                    position: "absolute left-[30%] top-[15%]",
                    width: "w-[32%]",
                    mobileWidth: "max-md:w-[90%]",
                    mobilePosition: "max-md:left-[5%] max-md:top-[6%]",
                },
                {
                    id: 2,
                    text: "Namun saat wawancara saya\n diinfromasikan bahwa gaji yang akan saya\n terima sebesar Rp.4.500.000. Apakah\n nominal tersebut masih berlaku?",
                    position: "absolute right-[28%] bottom-[28%]",
                    width: "w-[32%]",
                    mobileWidth: "max-md:w-[90%]",
                    mobilePosition: "max-md:left-[5%] max-md:right-auto max-md:top-[36%] max-md:bottom-auto",
                },
            ],

            narration: null,
            choices: null,
            fyi: null,
        },

        // SCENE 10
        {
            id: 10,
            name: "Scene 6B - Klarifikasi",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "HRD",
                image: budi,
                width: "w-[45%]",
                position: "absolute bottom-0 left-[15%]",
                mobileWidth: "max-md:w-[55%]",
                mobilePosition: "max-md:left-[-5%]",
            },

            dialog: {
                id: 1,
                text: "Kami memahami informasi yang disampaikan.\n Penyesuaian gaji akan kami usahakan\n setelah kamu mulai bekerja. Untuk saat ini,\n kamu bisa menggunakan kontrak yang sudah\n kami berikan dahulu",
                position: "absolute left-[42%] top-[20%]",
                width: "w-[34%]",
                mobileWidth: "max-md:w-[90%]",
                mobilePosition: "max-md:left-[5%] max-md:top-[7%]",
            },

            narration: null,
            choices: null,
            fyi: null,

            nextSceneId: 11,
        },

        // SCENE 11
        {
            id: 11,
            name: "Scene 11",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Employment",
                image: employment,
                width: "w-[55%]",
                position: "absolute top-[76px] left-[20%]",
                mobileWidth: "max-md:w-[80%]",
                mobilePosition: "max-md:mx-auto max-md:left-0 max-md:right-0  max-md:top-[20%]",
            },

            choices: [
                {
                    text: "Apa yang harus Nanda lakukan?",
                    nextSceneId: 12,
                },
            ],

            choicesPosition:
                "absolute bottom-10 left-[35%] w-[30%] max-md:bottom-[40%] max-md:left-[0%] max-md:right-0 max-md:mx-auto max-md:w-[70%]",

            dialog: null,
            narration: null,
            fyi: null,
        },

        // SCENE 12
        {
            id: 12,
            name: "Scene 12",

            background: {
                background: kantor,
                width: "w-full",
                height: "h-full",
                objectFit: "object-cover",
            },

            overlay: "bg-black/80",

            character: {
                name: "Penjelasan",
                image: penjelasan,
                width: "w-[55%]",
                position: "absolute top-[10%] left-1/2 -translate-x-1/2",
                mobileWidth: "max-md:w-[98%]",
                mobilePosition: "max-md:left-1/2 max-md:top-[20%] max-md:-translate-x-1/2",
            },

            actionButtons: {
                restartLabel: "Ulangi Story",
                exitLabel: "Pilih Story Lainnya",
            },

            actionButtonsPosition:
                "bottom-6 left-1/2 -translate-x-1/2 w-[55%] flex items-center justify-between max-md:bottom-[4%] max-md:w-[90%]",

            dialog: null,
            narration: null,
            choices: null,
            fyi: null,
        },
    ],
};

export default kontrakkerja;