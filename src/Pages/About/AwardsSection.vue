<template>
    <div>
        <section class="py-20">
            <header
                class="wrapper text-center pb-6 flex items-center justify-center"
            >
                <div class="md:w-1/2">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Why Choose Us?
                    </span>
                    <h2 class="mb-4 capitalize">
                        Awards and
                        <strong><i>Recognitions</i></strong>
                    </h2>
                    <p>
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                </div>
            </header>

            <article>
                <div
                    v-for="(award, index) in awards"
                    :key="index"
                    class="border-t border-b border-zinc-200"
                    :class="{ 'mt-9': index !== 0 }"
                >
                    <div class="wrapper py-7 flex items-center justify-between">
                        <div>
                            <img
                                :src="award.icon"
                                class="w-10"
                                :alt="award.title"
                            />
                        </div>
                        <h3 class="font-bold">{{ award.title }}</h3>
                        <p class="w-1/3">
                            {{ award.description }}
                        </p>
                        <h3 class="font-bold">{{ award.year }}</h3>
                    </div>
                </div>
            </article>
        </section>
    </div>
</template>

<script setup>
    import img1 from "../../assets/svgs/RedDot.svg";
    import img2 from "../../assets/svgs/Css.svg";
    import img3 from "../../assets/svgs/Award.svg";
    import img4 from "../../assets/svgs/Webby.svg";

    const awards = [
        {
            title: "The Red Dot",
            icon: img1,
            description:
                "We begin by thoroughly understanding your adipiscing elit. challenges.",
            year: "2024",
        },
        {
            title: "CSS Design",
            icon: img2,
            description:
                "We begin by thoroughly understanding your adipiscing elit. challenges.",
            year: "2024",
        },
        {
            title: "Awwwards",
            icon: img3,
            description:
                "We begin by thoroughly understanding your adipiscing elit. challenges.",
            year: "2024",
        },
        {
            title: "The Webby",
            icon: img4,
            description:
                "We begin by thoroughly understanding your adipiscing elit. challenges.",
            year: "2024",
        },
    ];
</script>

<style scoped>
</style>