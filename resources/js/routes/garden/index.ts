import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
export const show = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/garden/{flower}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
show.url = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { flower: args }
    }

    if (Array.isArray(args)) {
        args = {
            flower: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        flower: args.flower,
    }

    return show.definition.url
            .replace('{flower}', parsedArgs.flower.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
show.get = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
show.head = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
const showForm = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
showForm.get = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see routes/web.php:7
* @route '/garden/{flower}'
*/
showForm.head = (args: { flower: string | number } | [flower: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
export const kalachuchi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kalachuchi.url(options),
    method: 'get',
})

kalachuchi.definition = {
    methods: ["get","head"],
    url: '/garden/kalachuchi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
kalachuchi.url = (options?: RouteQueryOptions) => {
    return kalachuchi.definition.url + queryParams(options)
}

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
kalachuchi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kalachuchi.url(options),
    method: 'get',
})

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
kalachuchi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kalachuchi.url(options),
    method: 'head',
})

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
const kalachuchiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kalachuchi.url(options),
    method: 'get',
})

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
kalachuchiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kalachuchi.url(options),
    method: 'get',
})

/**
* @see \Inertia\Controller::__invoke
* @see vendor/inertiajs/inertia-laravel/src/Controller.php:13
* @route '/garden/kalachuchi'
*/
kalachuchiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kalachuchi.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kalachuchi.form = kalachuchiForm

const garden = {
    show: Object.assign(show, show),
    kalachuchi: Object.assign(kalachuchi, kalachuchi),
}

export default garden