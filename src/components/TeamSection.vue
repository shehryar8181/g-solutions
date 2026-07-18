<template>
    <div>
        <section class="wrapper py-20">
            <header class="pb-6">
                <div class="md:w-1/2">
                    <span class="text-[var(--primary-dark)] font-semibold">
                        // Our Team
                    </span>
                    <h2 class="mb-4 capitalize">
                        A
                        <strong><i>Fast</i></strong> Growing
                        <strong><i>Remote Focused</i></strong> Team
                    </h2>
                    <p class="mb-7">
                        Lorem ipsum dolor sit amet consectetur. Maecenas posuere
                        fusce neque porta tempor donec. Accumsan lacus ultricies
                        viverra orci.
                    </p>
                    <CommonButton v-if="route.path !== '/our_team'" to="our_team" text="Explore Our Team" />
                </div>
            </header>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                <RouterLink
                    v-for="(member, index) in teamMembers"
                    :key="index"
                    :to="member.route"
                    class="card overflow-hidden"
                >
                    <div class="img relative">
                        <img
                            :src="member.image"
                            class="h-76 w-full object-cover mb-3"
                            :alt="member.name"
                        />
                    </div>
                    <h5>{{ member.name }}</h5>
                    <small>{{ member.position }}</small>
                </RouterLink>
            </div>
        </section>
    </div>
</template>

<script setup>
    import CommonButton from "../components/CommonButton.vue";
    import { useRoute } from 'vue-router'
    import { computed } from 'vue'

    const route = useRoute();

    const teamMembers = [
        {
            name: "David K. Rozar",
            position: "Founder & CEO",
            image: "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1600",
            route: "/team/david",
        },
        {
            name: "Jane Doe",
            position: "Chief Marketing Officer",
            image: "https://images.pexels.com/photos/3184424/pexels-photo-3184424.jpeg?auto=compress&cs=tinysrgb&w=1600",
            route: "/team/jane",
        },
        {
            name: "John Smith",
            position: "Lead Designer",
            image: "https://images.pexels.com/photos/3184425/pexels-photo-3184425.jpeg?auto=compress&cs=tinysrgb&w=1600",
            route: "/team/john",
        },
    ];

</script>

<style scoped>
    .card .img::after {
        content: "LinkedIn";
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background-color: #ca8a0480;
        font-size: 2.5vw;
        color: #fff;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translateY(-100%);
        transition: all ease 0.4s;
    }

    .card:hover .img::after {
        transform: translateY(0);
    }

    .slide {
        display: flex;
        white-space: nowrap;
        animation: slide 30s linear infinite;
        width: max-content;
    }

    @keyframes slide {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-50%);
        }
    }
</style>