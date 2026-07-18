<script setup>
    import { ref, computed } from "vue";
    import img1 from "../../assets/images/bottle.jpeg";

    const activeTab = ref("All");

    const tabs = [
        {
            name: "All",
            projects: [
                {
                    img: img1,
                    projectName: "Creative Package Design 1",
                    desc: "Forget Photoshop. Discover thousands of image or video templates. Create manually within our dashboard.",
                    route: "/project-detail",
                },
                {
                    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2FyfGVufDB8fDB8fHww",
                    projectName: "Modern Logo Design",
                    desc: "Explore stylish and professional logo designs.",
                    route: "/project-2",
                },
            ],
        },
        {
            name: "Graphics",
            projects: [
                {
                    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FyfGVufDB8fDB8fHww",
                    projectName: "Digital Artwork 1",
                    desc: "High-resolution digital artworks for brands.",
                    route: "/project-3",
                },
                {
                    img: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
                    projectName: "Illustrative Graphics",
                    desc: "Creative illustrations for web and print.",
                    route: "/project-4",
                },
            ],
        },
        {
            name: "UX/UI",
            projects: [
                {
                    img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
                    projectName: "Minimalist Web UI",
                    desc: "Sleek and modern web UI for seamless user experience.",
                    route: "/project-5",
                },
            ],
        },
        {
            name: "Branding",
            projects: [
                {
                    img: "https://plus.unsplash.com/premium_photo-1677591655703-e6f11ffdb1cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2FyfGVufDB8fDB8fHww",
                    projectName: "Corporate Branding",
                    desc: "Comprehensive branding solutions for companies.",
                    route: "/project-6",
                },
                {
                    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhcnxlbnwwfHwwfHx8MA%3D%3D",
                    projectName: "Luxury Brand Identity",
                    desc: "Elegant and high-end brand identity design.",
                    route: "/project-7",
                },
            ],
        },
    ];

    const activeProjects = computed(() => {
        return tabs.find((tab) => tab.name === activeTab.value)?.projects || [];
    });
</script>

<template>
    <div class="wrapper pt-20">
        <!-- Tabs -->
        <div class="flex justify-center">
            <div class="flex gap-2 bg-zinc-900 w-fit p-1 rounded-full">
                <button
                    v-for="tab in tabs"
                    :key="tab.name"
                    @click="activeTab = tab.name"
                    class="py-2 px-4 font-semibold text-[14px] transition-all duration-300 rounded-full cursor-pointer"
                    :class="
                        activeTab === tab.name
                            ? 'bg-[var(--primary-color)] text-white'
                            : 'text-white'
                    "
                >
                    {{ tab.name }}
                </button>
            </div>
        </div>

        <!-- Tab Content -->
        <div v-if="activeProjects.length" class="mt-10 space-y-10">
            <div
                v-for="(project, index) in activeProjects"
                :key="project.projectName"
                class="flex items-stretch gap-10"
                :class="index % 2 === 0 ? 'flex-col sm:flex-row' : 'flex-col sm:flex-row-reverse'"
            >
                <!-- Image -->
                <div class="w-full sm:w-1/2 md:w-2/3">
                    <img
                        :src="project.img"
                        class="w-full h-100 xl:h-[70vh] rounded-2xl object-cover"
                        alt="Project Image"
                    />
                </div>

                <!-- Card Content -->
                <div
                    class="w-full sm:w-1/2 md:w-1/3 bg-[#E3E8EF] p-6 md:p-10 rounded-2xl flex flex-col justify-between"
                >
                    <div>
                        <h3 class="text-[1.4rem]/6 lg:text-[1.8vw]/[2.3vw] mb-6 font-bold">
                            {{ project.projectName }}
                        </h3>
                        <p class="text-gray-600 mt-2">{{ project.desc }}</p>
                    </div>
                    <div class="mt-4">
                        <RouterLink
                            :to="project.route"
                            class="font-bold flex items-center gap-1 text-[12px] lg:text-[1vw]"
                        >
                            See Project Details
                            <img src="../../assets/svgs/LongArrow.svg" alt="" />
                        </RouterLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
