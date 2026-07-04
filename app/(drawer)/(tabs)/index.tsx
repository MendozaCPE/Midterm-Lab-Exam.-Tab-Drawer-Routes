import { FontAwesome, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// Static post data
const POSTS = [
  {
    id: '1',
    initials: 'CP',
    name: 'Chef Pinoy',
    time: '2 hrs ago',
    content:
      "Sharing my top-secret Healthy Bowl recipe today! Best for breakfast or post-workout meals. 🥗 🥑",
    hasRecipe: true,
    likes: 124,
    comments: 42,
    bgColor: '#607d8b',
  },
  {
    id: '2',
    initials: 'MS',
    name: 'Maria Santos',
    time: '5 hrs ago',
    content:
      "Just finished my 5K morning run around the campus! Feels so refreshing. Keep moving guys! 🏃 💨",
    hasRecipe: false,
    likes: 89,
    comments: 12,
    bgColor: '#78909c',
  },
  {
    id: '3',
    initials: 'FG',
    name: 'Fitness Guide',
    time: 'Yesterday',
    content:
      "Quick reminder: Drinking water before meals helps boost metabolism by 24–30% over a period of 1–1.5 hours. Stay hydrated! 💧",
    hasRecipe: false,
    likes: 310,
    comments: 95,
    bgColor: '#546e7a',
  },
];

function PostCard({ post }: { post: (typeof POSTS)[0] }) {
  const router = useRouter();

  return (
    <View style={styles.card}>
      {/* Post header */}
      <View style={styles.postHeader}>
        <View style={[styles.avatar, { backgroundColor: post.bgColor }]}>
          <Text style={styles.avatarText}>{post.initials}</Text>
        </View>
        <View style={styles.postMeta}>
          <Text style={styles.postName}>{post.name}</Text>
          <Text style={styles.postTime}>{post.time}</Text>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <Text style={styles.moreDots}>···</Text>
        </TouchableOpacity>
      </View>

      {/* Post content */}
      <Text style={styles.postContent}>{post.content}</Text>

      {/* Recipe card */}
      {post.hasRecipe && (
        <TouchableOpacity
          style={styles.recipeCard}
          onPress={() => router.push('/(drawer)/(tabs)/details' as any)}
        >
          <View style={styles.recipeIconWrap}>
            <MaterialCommunityIcons name="food" size={18} color="#0e53f3" />
          </View>
          <View style={styles.recipeTextWrap}>
            <Text style={styles.recipeTitle}>Special Healthy Recipe</Text>
            <Text style={styles.recipeSubtitle}>Click to view details and ingredients</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#999" />
        </TouchableOpacity>
      )}

      {/* Likes / Comments count */}
      <View style={styles.statsRow}>
        <Text style={styles.statsText}>👍 {post.likes} Likes</Text>
        <Text style={styles.statsText}>{post.comments} Comments</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <FontAwesome name="thumbs-o-up" size={16} color="#555" />
          <Text style={styles.actionText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <MaterialCommunityIcons name="comment-outline" size={16} color="#555" />
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <MaterialCommunityIcons name="share-outline" size={16} color="#555" />
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Create post bar */}
      <View style={styles.createPost}>
        <View style={styles.createAvatar}>
          <Ionicons name="person" size={20} color="#fff" />
        </View>
        <View style={styles.createInput}>
          <Text style={styles.createInputText}>What's on your mind, Jason?</Text>
        </View>
      </View>

      {/* Action buttons row */}
      <View style={styles.createActionsRow}>
        <TouchableOpacity style={styles.createAction}>
          <Ionicons name="videocam" size={14} color="#e53935" />
          <Text style={styles.createActionText}>Live</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createAction}>
          <Ionicons name="image" size={14} color="#4caf50" />
          <Text style={styles.createActionText}>Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.createAction}>
          <MaterialCommunityIcons name="emoticon-happy-outline" size={14} color="#ffc107" />
          <Text style={styles.createActionText}>Feeling</Text>
        </TouchableOpacity>
      </View>

      {/* Posts */}
      {POSTS.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      <View style={{ height: 16 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  createPost: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 2,
    gap: 10,
  },
  createAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#90a4ae',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  createInputText: {
    color: '#aaa',
    fontSize: 14,
  },
  createActionsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 8,
  },
  createAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  createActionText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    marginBottom: 8,
    paddingVertical: 12,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  postMeta: {
    flex: 1,
    marginLeft: 10,
  },
  postName: {
    fontWeight: '700',
    fontSize: 15,
    color: '#1a1a2e',
  },
  postTime: {
    fontSize: 12,
    color: '#888',
    marginTop: 1,
  },
  moreBtn: {
    padding: 4,
  },
  moreDots: {
    fontSize: 18,
    color: '#888',
    letterSpacing: 1,
  },
  postContent: {
    fontSize: 14,
    color: '#333',
    paddingHorizontal: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  recipeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 10,
    backgroundColor: '#f5fbff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b3e5fc',
    padding: 10,
    gap: 8,
  },
  recipeIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e1f5fe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recipeTextWrap: {
    flex: 1,
  },
  recipeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0e53f3',
  },
  recipeSubtitle: {
    fontSize: 11,
    color: '#888',
    marginTop: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginBottom: 4,
  },
  statsText: {
    fontSize: 12,
    color: '#666',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 4,
    paddingHorizontal: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  actionText: {
    fontSize: 13,
    color: '#555',
  },
});
