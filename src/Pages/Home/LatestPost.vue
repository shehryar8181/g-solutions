<template>
    <div>
        <section class="wrapper pb-10">
            <header
                class="relative z-10 mb-10 flex items-center justify-between"
            >
                <div class="sm:w-1/2">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Elevate & Unlock
                    </span>
                    <h2 v-letter-animate class="mb-4">
                        <span class="mr-2">Read</span> <span class="mr-2">the</span> 
                        <strong class="mr-2 italic">Latest</strong> <strong class="mr-2 italic">Post</strong> <span>From</span> <br class="hidden lg:block"> <span>Our</span>
                        <strong class="mx-1 italic"
                            >Resources
                        </strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <div
                    v-for="(post, index) in blogPosts"
                    :key="index"
                    class="card flex flex-col justify-between border-2 border-zinc-200 p-6"
                >
                    <div>
                        <div class="flex items-center gap-2 mb-3">
                        <img
                            src="../../assets/svgs/Calender.svg"
                            alt="Calendar Icon"
                        />
                        <span>{{ post.date }}</span>
                    </div>

                    <div class="flex items-center gap-6 mb-5">
                        <h3 class="text-[1.3rem] lg:text-[1.7vw]">
                            {{ post.title }}
                        </h3>
                        <div
                            class="border border-zinc-400 w-fit p-3 rounded-2xl"
                        >
                            <RouterLink to="/">
                                <svg
                                    width="11"
                                    height="9"
                                    viewBox="0 0 11 9"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M1.05339 3.83251C0.774191 3.83251 0.547852 4.05885 0.547852 4.33806C0.547852 4.61726 0.774191 4.8436 1.05339 4.8436V3.83251ZM10.4376 4.69553C10.6351 4.4981 10.6351 4.17801 10.4376 3.98058L7.22035 0.763308C7.02291 0.565877 6.70284 0.565877 6.5054 0.763308C6.30798 0.960734 6.30798 1.28082 6.50541 1.47826L9.36521 4.33806L6.50541 7.19782C6.30798 7.39525 6.30798 7.71537 6.50541 7.9128C6.70284 8.11023 7.02291 8.11023 7.22035 7.9128L10.4376 4.69553ZM1.05339 4.8436H10.0802V3.83251H1.05339V4.8436Z"
                                        fill="#234067"
                                    />
                                </svg>
                            </RouterLink>
                        </div>
                    </div>
                    </div>
                    <img
                        :src="post.image"
                        :alt="post.title"
                        class="rounded-md"
                    />
                </div>
            </article>

        </section>
        <div class="pt-10 bg-white">
            <video loop muted autoplay src="https://videos.pexels.com/video-files/29650692/12756836_640_360_60fps.mp4" class="w-full"></video>
        </div>
    </div>
</template>

<script setup>
    import { ref } from "vue";

    const blogPosts = ref([
        {
            date: "Dec 12, 2024",
            title: "Why Cybersecurity is Critical for Modern Businesses",
            image: "https://images.unsplash.com/photo-1741412252445-afc4139099eb?w=600&auto=format&fit=crop&q=60",
        },
        {
            date: "Jan 5, 2025",
            title: "The Future of AI in Web Development",
            image: "https://images.unsplash.com/photo-1733509213080-db2aca1bc244?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzMXx8fGVufDB8fHx8fA%3D%3D",
        },
        {
            date: "Feb 20, 2025",
            title: "How to Optimize Your Website for Better Performance",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=60",
        },
    ]);
</script>

<style scoped>
</style>