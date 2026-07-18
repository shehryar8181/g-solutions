<template>
    <div>
        <section
            class="wrapper bg-[#121318] text-white py-20 relative"
        >
            <div
                style="
                    background: linear-gradient(
                        131.86deg,
                        #ff9900 16.06%,
                        #4573d2 53.03%,
                        #ef8ef8 86.48%
                    );
                "
                class="h-[400px] w-[400px] rounded-full blur-[200px] absolute top-0 right-30"
            ></div>

            <div
                style="
                    background: linear-gradient(
                        131.86deg,
                        #ff9900 16.06%,
                        #4573d2 53.03%,
                        #ef8ef8 86.48%
                    );
                "
                class="h-[400px] w-[400px] rounded-full blur-[200px] absolute bottom-0 left-30"
            ></div>

            <header class="pb-6 relative z-10 mb-10">
                <div class="sm:w-1/2 lg:w-2/3 overflow-hidden">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Our Portfolio
                    </span>
                    <h2 v-letter-animate class="mb-4">
                        <strong class="me-3 italic"><i>Our</i></strong>
                        <span class="me-2">Best</span>
                        <span class="me-2">Recent</span>
                        <strong class="me-2 italic"><i>Projects</i></strong>
                        <br class="hidden md:block" />
                        <span class="me-2">You'll</span>
                        <strong class="me-2 italic"><i>Love</i></strong>
                        <span class="me-2">To</span>
                        <span>Check-Out</span>
                    </h2>
                    <p ref="paragraph">
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article
                v-for="(project, index) in projects"
                :key="index"
                class="flex items-start justify-between mb-20 overflow-hidden"
            >
                <div class="hidden sm:flex gap-2 items-center w-[40%]">
                    <div class="h-2 w-2 bg-white rounded-full"></div>
                    <h6 class="font-semibold">{{ project.category }}</h6>
                </div>

                <div class="w-full">
                    <div class="flex gap-8 items-end justify-between">
                        <div>
                            <h4 class="font-[200]">{{ project.title }}</h4>
                            <h3 class="mb-0">{{ project.description }}</h3>
                        </div>
                        <div class="pb-1">
                            <RouterLink
                                :to="project.link"
                                class="underline whitespace-nowrap"
                                >View Project</RouterLink
                            >
                        </div>
                    </div>

                    <!-- Media Container -->
                    <div
                        class="flex flex-col sm:flex-row items-stretch gap-10 mt-5"
                    >
                        <div class="flex-2">
                            <video
                                :ref="(el) => setVideoRef(index, el)"
                                loop
                                muted
                                :src="project.video"
                                @mouseenter="playVideo(index)"
                                @mouseleave="pauseVideo(index)"
                                class="w-full h-full object-cover aspect-[3/2] rounded-2xl"
                            />
                        </div>

                        <div class="flex-1">
                            <img
                                :ref="(el) => setImageRef(index, el)"
                                :src="project.image"
                                class="w-full h-full object-cover aspect-[3/2] rounded-2xl"
                                alt=""
                            />
                        </div>
                    </div>
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
    import { ref } from "vue";
    import img from "../../assets/images/p_1.png";
    import video from "../../assets/videos/p_1.mp4";
    import video2 from "../../assets/videos/p_2.mp4";

    const projects = ref([
        {
            category: "Artificial Intelligence",
            title: "Surge AI",
            description: "Designing for the World’s Leading LLM’s",
            video: video,
            image: img,
            link: "/project/surge-ai",
        },

        {
            category: "Pharma",
            title: "Clinical Ink",
            description: "Designing the Future of Clinical Trials",
            video: video2,
            image: img,
            link: "/project/crypto-hub",
        },

        {
            category: "Healthcare",
            title: "Relias",
            description: "Systemizing Growth through Design",
            video: video,
            image: img,
            link: "/project/financepro",
        },
    ]);

    const videoRef = ref([]);
    const imageRef = ref([]);

    const setVideoRef = (i, el) => {
        if (el) videoRef.value[i] = el;
    };
    const setImageRef = (i, el) => {
        if (el) imageRef.value[i] = el;
    };

    const playVideo = (index) => {
        if (videoRef.value[index]) {
            videoRef.value[index].play();
        }
    };

    const pauseVideo = (index) => {
        if (videoRef.value[index]) {
            videoRef.value[index].pause();
            videoRef.value[index].currentTime = 0;
        }
    };

</script>

<style scoped>
    section::after {
        content: "";
        background-image: url("../../assets/svgs/HeroLanding.svg");
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background-position: center;
        background-size: cover;
        pointer-events: none;
    }
</style>