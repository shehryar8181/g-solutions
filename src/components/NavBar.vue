<template>
    <Disclosure
        as="nav"
        class="fixed w-full py-0 z-50 bg-[#18181B]"
        v-slot="{ open }"
    >
        <div>
            <div class="wrapper">
                <div class="relative flex h-16 items-center justify-between">
                    <div
                        class="flex flex-1 items-center justify-between sm:items-stretch"
                    >
                        <div ref="logo" class="logo flex shrink-0 items-center">
                            <h5
                                class="text-2xl 2xl:text-3xl text-white font-[700] tracking-widest"
                            >
                                LOGO
                            </h5>
                        </div>
                        <div ref="navlinks" class="hidden sm:ml-6 md:flex items-center justify-center">
                            <div
                                class="flex space-x-4 bg-[#FFFFFF14] rounded-full p-1"
                            >
                                <RouterLink
                                    v-for="item in navigation"
                                    :key="item.name"
                                    :to="item.route"
                                    class="rounded-full px-6 py-2 text-xs 2xl:text-[14px] 3xl:text-[18px] text-white hover:bg-zinc-700 font-[200]"
                                    :aria-current="
                                        item.current ? 'page' : undefined
                                    "
                                >
                                    {{ item.name }}
                                </RouterLink>
                            </div>
                        </div>
                        <div ref="contact" class="flex items-center">
                            <RouterLink
                                to="/contact"
                                class="py-2 px-8 mt-5 lg:mt-0 rounded-full bg-white text-xs 2xl:text-[14px] 3xl:text-[18px] font-bold cursor-pointer"
                            >
                                Contact Us
                            </RouterLink>
                        </div>
                    </div>

                    <div class="md:hidden">
                        <!-- Mobile menu button-->
                        <DisclosureButton
                            class="relative inline-flex items-center justify-center rounded-full p-2 ms-2 bg-white text-black hover:bg-zinc-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-none focus:ring-inset"
                        >
                            <span class="absolute -inset-0.5" />
                            <span class="sr-only">Open main menu</span>
                            <Bars3Icon
                                v-if="!open"
                                class="block size-6"
                                aria-hidden="true"
                            />
                            <XMarkIcon
                                v-else
                                class="block size-6"
                                aria-hidden="true"
                            />
                        </DisclosureButton>
                    </div>
                </div>
            </div>
        </div>

        <!-- Mobile Menu with Transition -->
        <transition
            enter-active-class="transition transform duration-400 ease-out"
            enter-from-class="opacity-0 -translate-y-5"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition transform duration-300 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-5"
        >
            <DisclosurePanel v-if="open" class="md:hidden">
                <div class="space-y-1 px-2 pt-2 pb-3 bg-zinc-900">
                    <DisclosureButton
                        v-for="item in navigation"
                        :key="item.name"
                        :to="item.route"
                        :class="[
                            item.current
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                            'block rounded-md px-3 py-2 text-base font-medium',
                        ]"
                        :aria-current="item.current ? 'page' : undefined"
                    >
                        {{ item.name }}
                    </DisclosureButton>
                </div>
            </DisclosurePanel>
        </transition>
    </Disclosure>
</template>

<script setup>
    import { ref } from "vue";
    import {
        Disclosure,
        DisclosureButton,
        DisclosurePanel,
        Menu,
        MenuButton,
        MenuItem,
        MenuItems,
    } from "@headlessui/vue";
    import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/vue/24/outline";

    const logo = ref(null);
    const navlinks = ref(null);
    const contact = ref(null);

    const navigation = [
        { name: "Home", route: "/", current: true },
        { name: "About Us", route: "/about", current: false },
        { name: "Services", route: "/services", current: false },
        { name: "Portfolio", route: "portfolio", current: false },
    ];
</script>


<style scoped>
    .router-link-active {
        background-color: #fff;
        color: #18224e;
        font-weight: 700;
    }
</style>
