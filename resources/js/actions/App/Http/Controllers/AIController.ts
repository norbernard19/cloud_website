import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\AIController::chat
* @see app/Http/Controllers/AIController.php:11
* @route '/ai/chat'
*/
export const chat = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chat.url(options),
    method: 'post',
})

chat.definition = {
    methods: ["post"],
    url: '/ai/chat',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\AIController::chat
* @see app/Http/Controllers/AIController.php:11
* @route '/ai/chat'
*/
chat.url = (options?: RouteQueryOptions) => {
    return chat.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\AIController::chat
* @see app/Http/Controllers/AIController.php:11
* @route '/ai/chat'
*/
chat.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chat.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AIController::chat
* @see app/Http/Controllers/AIController.php:11
* @route '/ai/chat'
*/
const chatForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: chat.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\AIController::chat
* @see app/Http/Controllers/AIController.php:11
* @route '/ai/chat'
*/
chatForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: chat.url(options),
    method: 'post',
})

chat.form = chatForm

const AIController = { chat }

export default AIController