class ChatChannel < ApplicationCable::Channel
  def subscribed
    stream_from "chat"
  end

  def receive(data)
    # When the front-end sends a message
    Message.create!(
      content: data["content"],
      user_name: data["user_name"]
    )
  end
end